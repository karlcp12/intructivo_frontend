import { useEffect, useState } from "react";
import { getPersonasK, deletePersonaK } from "../../services/KApi.service";
import { KButton } from "../atoms/KButton";
import { KBadge } from "../atoms/KBadge";

// Organismo: KTablePersonas
// Se encarga de mostrar la lista de personas (clientes, cobradores, admins)
// Los campos vienen de la tabla 'kpersonas' de la base de datos.
export const KTablePersonas = () => {
    const [personas, setPersonas] = useState([]);

    // fetchData: función que pide la lista al backend y actualiza el estado
    const fetchData = async () => {
        const data = await getPersonasK();
        if (data) setPersonas(data);
    };

    // useEffect se ejecuta una sola vez al cargar el componente ([] = sin dependencias)
    useEffect(() => {
        fetchData();
    }, []);

    // handleEliminar: elimina la persona del backend y recarga la tabla
    const handleEliminar = async (id) => {
        if (!confirm("¿Estás seguro de eliminar esta persona?")) return;
        await deletePersonaK(String(id));
        fetchData(); // recargar la tabla
    };

    return (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
                <tr style={{ background: "#f3f4f6", textAlign: "left" }}>
                    <th style={{ padding: "10px" }}>Identificación</th>
                    <th style={{ padding: "10px" }}>Nombres</th>
                    <th style={{ padding: "10px" }}>Teléfono</th>
                    <th style={{ padding: "10px" }}>Rol</th>
                    <th style={{ padding: "10px" }}>Estado</th>
                    <th style={{ padding: "10px" }}>Acciones</th>
                </tr>
            </thead>
            <tbody>
                {/* Iteramos sobre el arreglo de personas para crear las filas dinámicamente */}
                {personas.map((p) => (
                    <tr key={p.id_kpersona} style={{ borderBottom: "1px solid #e5e7eb" }}>
                        <td style={{ padding: "10px" }}>{p.kidentificacion}</td>
                        <td style={{ padding: "10px" }}>{p.knombres}</td>
                        <td style={{ padding: "10px" }}>{p.ktelefono}</td>
                        <td style={{ padding: "10px" }}>{p.krol}</td>
                        <td style={{ padding: "10px" }}>
                            {/* KBadge muestra el estado con color */}
                            <KBadge status={p.kestado === 1 ? "activo" : "mora"} />
                        </td>
                        <td style={{ padding: "10px" }}>
                            <KButton text="Eliminar" variant="danger" onClick={() => handleEliminar(p.id_kpersona)} />
                        </td>
                    </tr>
                ))}
                {personas.length === 0 && (
                    <tr><td colSpan={6} style={{ padding: "20px", textAlign: "center", color: "#9ca3af" }}>No hay personas registradas</td></tr>
                )}
            </tbody>
        </table>
    );
};
