import { useEffect, useState } from "react";
import { getGastosK } from "../../services/KApi.service";

// Organismo: KTableGastos
// Tabla 'kgastos': id_kgasto, kfecha, kdetalle, kvalor, kestado
export const KTableGastos = () => {
    const [gastos, setGastos] = useState([]);

    useEffect(() => {
        // Pedimos al backend la lista de gastos operativos /api/gastos
        getGastosK().then(data => {
            if (data) setGastos(data);
        });
    }, []);

    return (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
                <tr style={{ background: "#f3f4f6", textAlign: "left" }}>
                    <th style={{ padding: "10px" }}>Fecha</th>
                    <th style={{ padding: "10px" }}>Detalle</th>
                    <th style={{ padding: "10px" }}>Valor</th>
                    <th style={{ padding: "10px" }}>Estado</th>
                </tr>
            </thead>
            <tbody>
                {gastos.map((g) => (
                    <tr key={g.id_kgasto} style={{ borderBottom: "1px solid #e5e7eb" }}>
                        <td style={{ padding: "10px" }}>{g.kfecha ? String(g.kfecha).split('T')[0] : '-'}</td>
                        <td style={{ padding: "10px" }}>{g.kdetalle}</td>
                        <td style={{ padding: "10px" }}>${Number(g.kvalor).toLocaleString()}</td>
                        <td style={{ padding: "10px" }}>{Number(g.kestado) === 1 ? 'activo' : 'inactivo'}</td>
                    </tr>
                ))}
                {gastos.length === 0 && (
                    <tr><td colSpan={4} style={{ padding: "20px", textAlign: "center", color: "#9ca3af" }}>No hay gastos registrados</td></tr>
                )}
            </tbody>
        </table>
    );
};
