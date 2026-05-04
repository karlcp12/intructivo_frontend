import { useEffect, useState } from "react";
import { getPrestamosK } from "../../services/KApi.service";
import { KBadge } from "../atoms/KBadge";

// Organismo: KTablePrestamos
// Lista los préstamos con sus columnas reales de la tabla 'kprestamos':
// id_kprestamo, kficha, kfecha_prestamo, kinteres, ktiempo, kvalor_prestamo,
// kvalor_futuro, ktipo, kpersona (FK), kestado
export const KTablePrestamos = () => {
    const [prestamos, setPrestamos] = useState([]);

    useEffect(() => {
        // Al montar el componente, pedimos los préstamos al backend /api/prestamos
        getPrestamosK().then(data => {
            if (data) setPrestamos(data);
        });
    }, []);

    return (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
                <tr style={{ background: "#f3f4f6", textAlign: "left" }}>
                    <th style={{ padding: "10px" }}>ID Cliente</th>
                    <th style={{ padding: "10px" }}>Valor Prestado</th>
                    <th style={{ padding: "10px" }}>Valor Futuro</th>
                    <th style={{ padding: "10px" }}>Interés %</th>
                    <th style={{ padding: "10px" }}>Plazo (meses)</th>
                    <th style={{ padding: "10px" }}>Tipo</th>
                    <th style={{ padding: "10px" }}>Estado</th>
                </tr>
            </thead>
            <tbody>
                {prestamos.map((p) => (
                    <tr key={p.id_kprestamo} style={{ borderBottom: "1px solid #e5e7eb" }}>
                        {/* kpersona es la FK que apunta al id_kpersona de la tabla kpersonas */}
                        <td style={{ padding: "10px" }}>{p.kpersona}</td>
                        <td style={{ padding: "10px" }}>${Number(p.kvalor_prestamo).toLocaleString()}</td>
                        <td style={{ padding: "10px" }}>${Number(p.kvalor_futuro).toLocaleString()}</td>
                        <td style={{ padding: "10px" }}>{p.kinteres}%</td>
                        <td style={{ padding: "10px" }}>{p.ktiempo} meses</td>
                        <td style={{ padding: "10px" }}>{p.ktipo}</td>
                        <td style={{ padding: "10px" }}>
                            {/* KBadge muestra el estado: activo, finalizado, mora */}
                            <KBadge status={p.kestado} />
                        </td>
                    </tr>
                ))}
                {prestamos.length === 0 && (
                    <tr><td colSpan={7} style={{ padding: "20px", textAlign: "center", color: "#9ca3af" }}>No hay préstamos registrados</td></tr>
                )}
            </tbody>
        </table>
    );
};
