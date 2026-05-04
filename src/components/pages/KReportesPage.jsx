import { useEffect, useState } from "react";
import { getPrestamosK, getMovimientosK, getCuotasK } from "../../services/KApi.service";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

// Página: KReportesPage
// Calcula y muestra los reportes financieros requeridos por el caso de estudio:
// - Total prestado (suma de kvalor_prestamo de todos los préstamos)
// - Total recaudado (suma de kvalor de los movimientos tipo 'ingreso')
// - Cartera pendiente (total prestado - total recaudado)
// - Créditos en mora (préstamos con kestado === 'mora')
// - Cuotas vencidas (cuotas con kestado === 'vencida')
export const KReportesPage = () => {
    const [totalPrestado, setTotalPrestado] = useState(0);
    const [totalRecaudado, setTotalRecaudado] = useState(0);
    const [creditosMora, setCreditosMora] = useState(0);
    const [cuotasVencidas, setCuotasVencidas] = useState(0);

    useEffect(() => {
        // Cálculo: Total Prestado y Créditos en Mora
        getPrestamosK().then(data => {
            if (data) {
                // reduce() acumula la suma de todos los montos
                const suma = data.reduce((acc, p) => acc + Number(p.kvalor_prestamo || 0), 0);
                setTotalPrestado(suma);
                // filter() cuenta sólo los préstamos con estado '2' = mora
                setCreditosMora(data.filter(p => Number(p.kestado) === 2).length);
            }
        });

        // Cálculo: Total Recaudado (movimientos de ingreso)
        getMovimientosK().then(data => {
            if (data) {
                const suma = data
                    .filter(m => m.ktipo === "ingreso")
                    .reduce((acc, m) => acc + Number(m.kvalor || 0), 0);
                setTotalRecaudado(suma);
            }
        });

        // Cálculo: Cuotas Vencidas
        getCuotasK().then(data => {
            if (data) {
                setCuotasVencidas(data.filter(c => c.kestado === "vencida").length);
            }
        });
    }, []);

    // Flujo de Caja = Total Recaudado - Total Prestado
    const flujoCaja = totalRecaudado - totalPrestado;

    const cards = [
        { label: "Total Prestado", value: `$${totalPrestado.toLocaleString()}`, color: "white", textColor: "black", border: "1px solid black" },
        { label: "Total Recaudado", value: `$${totalRecaudado.toLocaleString()}`, color: "white", textColor: "black", border: "1px solid black" },
        { label: "Cartera Pendiente", value: `$${(totalPrestado - totalRecaudado).toLocaleString()}`, color: "white", textColor: "black", border: "1px solid black" },
        { label: "Créditos en Mora", value: `${creditosMora} créditos`, color: "white", textColor: "black", border: "1px solid black" },
        { label: "Cuotas Vencidas", value: `${cuotasVencidas} cuotas`, color: "white", textColor: "black", border: "1px solid black" },
        { label: "Flujo de Caja", value: `$${flujoCaja.toLocaleString()}`, color: "white", textColor: "black", border: "1px solid black" },
    ];

    const handleGeneratePDF = () => {
        const doc = new jsPDF();
        
        doc.setFontSize(18);
        doc.setTextColor(40);
        doc.text("Reportes Financieros", 14, 22);
        
        doc.setFontSize(11);
        doc.setTextColor(100);
        doc.text("Resumen general del estado de la microfinanciera.", 14, 30);

        autoTable(doc, {
            startY: 40,
            head: [['Indicador', 'Valor']],
            body: [
                ['Total Prestado', `$${totalPrestado.toLocaleString()}`],
                ['Total Recaudado', `$${totalRecaudado.toLocaleString()}`],
                ['Cartera Pendiente', `$${(totalPrestado - totalRecaudado).toLocaleString()}`],
                ['Créditos en Mora', `${creditosMora} créditos`],
                ['Cuotas Vencidas', `${cuotasVencidas} cuotas`],
                ['Flujo de Caja', `$${flujoCaja.toLocaleString()}`],
            ],
            theme: 'striped',
            headStyles: { fillColor: [0, 0, 0] }
        });

        doc.save("reportes_microfinanciera.pdf");
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                    <h1>Reportes</h1>
                    <p>Resumen general del estado de la microfinanciera.</p>
                </div>
                <button 
                    onClick={handleGeneratePDF}
                    style={{
                        padding: '10px 20px',
                        backgroundColor: 'white',
                        color: 'black',
                        border: '1px solid black',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        fontWeight: 'bold',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        marginTop: '20px'
                    }}
                >
                    Generar PDF
                </button>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px", marginTop: "20px" }}>
                {cards.map(card => (
                    <div key={card.label} style={{ padding: "25px", background: card.color, borderRadius: "12px", border: card.border, boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
                        <h3 style={{ margin: "0 0 10px", fontSize: "0.9rem", color: "black" }}>{card.label}</h3>
                        <p style={{ fontSize: "2rem", color: card.textColor, margin: 0, fontWeight: "bold" }}>{card.value}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};
