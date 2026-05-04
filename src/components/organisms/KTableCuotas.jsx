import { useEffect, useState } from "react";
import { getCuotasK, updateCuotaEstadoK, createMovimientoK } from "../../services/KApi.service";
import { KBadge } from "../atoms/KBadge";
import { KButton } from "../atoms/KButton";

// Organismo: KTableCuotas
// Muestra las cuotas de la tabla 'kcuotas':
// id_kcuota, kfecha_pago, knro_cuota, kvalor, kprestamo (FK), kestado
// El botón "Pagar" cambia el estado a 'pagada' y registra un movimiento de ingreso
export const KTableCuotas = () => {
    const [cuotas, setCuotas] = useState([]);

    const fetchData = async () => {
        const data = await getCuotasK();
        if (data) setCuotas(data);
    };

    useEffect(() => {
        fetchData();
    }, []);

    // handlePagar: Flujo de pago de cuota
    // 1. Cambia el estado de la cuota a 'pagada' (PATCH /api/cuotas/:id)
    // 2. Registra un movimiento tipo 'ingreso' (POST /api/movimientos)
    // 3. Recarga la tabla para reflejar el cambio
    const handlePagar = async (cuota) => {
        if (cuota.kestado === "pagada") {
            alert("Esta cuota ya fue pagada.");
            return;
        }
        await updateCuotaEstadoK(cuota.id_kcuota, "pagada");
        await createMovimientoK({
            kfecha: new Date().toISOString().split("T")[0],
            kvalor: cuota.kvalor,
            ktipo: "ingreso",
            kestado: "activo"
        });
        alert("¡Pago registrado correctamente!");
        fetchData();
    };

    return (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
                <tr style={{ background: "#f3f4f6", textAlign: "left" }}>
                    <th style={{ padding: "10px" }}># Cuota</th>
                    <th style={{ padding: "10px" }}>Fecha Pago</th>
                    <th style={{ padding: "10px" }}>Valor</th>
                    <th style={{ padding: "10px" }}>Préstamo ID</th>
                    <th style={{ padding: "10px" }}>Estado</th>
                    <th style={{ padding: "10px" }}>Acción</th>
                </tr>
            </thead>
            <tbody>
                {cuotas.map((c) => (
                    <tr key={c.id_kcuota} style={{ borderBottom: "1px solid #e5e7eb" }}>
                        <td style={{ padding: "10px" }}>{c.knro_cuota}</td>
                        <td style={{ padding: "10px" }}>{c.kfecha_pago ? String(c.kfecha_pago).split('T')[0] : '-'}</td>
                        <td style={{ padding: "10px" }}>${Number(c.kvalor).toLocaleString()}</td>
                        {/* kprestamo es la FK que asocia la cuota a su préstamo */}
                        <td style={{ padding: "10px" }}>#{c.kprestamo}</td>
                        <td style={{ padding: "10px" }}>
                            <KBadge status={c.kestado} />
                        </td>
                        <td style={{ padding: "10px" }}>
                            {c.kestado !== "pagada" && (
                                <KButton text="Pagar" variant="primary" onClick={() => handlePagar(c)} />
                            )}
                        </td>
                    </tr>
                ))}
                {cuotas.length === 0 && (
                    <tr><td colSpan={6} style={{ padding: "20px", textAlign: "center", color: "#9ca3af" }}>No hay cuotas registradas</td></tr>
                )}
            </tbody>
        </table>
    );
};
