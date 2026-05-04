import { useEffect, useState } from "react";
import { getMovimientosK } from "../../services/KApi.service";

// Organismo: KTableMovimientos
// Tabla 'kmovimientos': id_kmovimiento, kfecha, kvalor, ktipo (ingreso/egreso), kestado
// Los movimientos son el historial financiero de la microfinanciera
export const KTableMovimientos = () => {
    const [movimientos, setMovimientos] = useState([]);

    useEffect(() => {
        // Obtenemos todos los movimientos (ingresos = pagos, egresos = préstamos/gastos)
        getMovimientosK().then(data => {
            if (data) setMovimientos(data);
        });
    }, []);

    return (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
                <tr style={{ background: "#f3f4f6", textAlign: "left" }}>
                    <th style={{ padding: "10px" }}>Fecha</th>
                    <th style={{ padding: "10px" }}>Tipo</th>
                    <th style={{ padding: "10px" }}>Valor</th>
                    <th style={{ padding: "10px" }}>Estado</th>
                </tr>
            </thead>
            <tbody>
                {movimientos.map((m) => (
                    <tr key={m.id_kmovimiento} style={{ borderBottom: "1px solid #e5e7eb" }}>
                        <td style={{ padding: "10px" }}>{m.kfecha ? String(m.kfecha).split('T')[0] : '-'}</td>
                        {/* ktipo puede ser 'ingreso' (verde) o 'egreso' (rojo) */}
                        <td style={{ padding: "10px" }}>
                            <span style={{ color: m.ktipo === "ingreso" ? "#16a34a" : "#dc2626", fontWeight: "bold" }}>
                                {m.ktipo?.toUpperCase()}
                            </span>
                        </td>
                        <td style={{ padding: "10px" }}>${Number(m.kvalor).toLocaleString()}</td>
                        <td style={{ padding: "10px" }}>{Number(m.kestado) === 1 ? 'activo' : 'inactivo'}</td>
                    </tr>
                ))}
                {movimientos.length === 0 && (
                    <tr><td colSpan={4} style={{ padding: "20px", textAlign: "center", color: "#9ca3af" }}>No hay movimientos registrados</td></tr>
                )}
            </tbody>
        </table>
    );
};
