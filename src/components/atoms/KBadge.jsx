// Átomo: KBadge
// Muestra un badge de color según el estado.
// Soporta estados de texto ('activo','mora','pagado','pendiente','vencido')
// y estados numéricos de la BD (0=pendiente, 1=activo/pagado, 2=mora/vencido)

// Mapeamos el valor numérico a un string legible
const mapEstado = (status) => {
    if (typeof status === "number") {
        if (status === 1) return "activo";
        if (status === 2) return "mora";
        return "pendiente";
    }
    return String(status).toLowerCase();
};

export const KBadge = ({ status }) => {
    const estado = mapEstado(status);
    return <span className={`badge badge-${estado}`}>{estado}</span>;
};
