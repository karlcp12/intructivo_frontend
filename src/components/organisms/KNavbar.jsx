import { Link } from "react-router-dom";
// Este organismo sirve para navegar entre las distintas páginas
export const KNavbar = () => {
    return (
        <nav style={{ display: "flex", gap: "15px", background: "white", padding: "15px", borderBottom: "2px solid black" }}>
            {/* Link es de react-router-dom y evita que la página se recargue por completo */}
            <Link to="/personas" className="btn btn-secondary" style={{ textDecoration: "none", color: "black" }}>Personas</Link>
            <Link to="/prestamos" className="btn btn-secondary" style={{ textDecoration: "none", color: "black" }}>Préstamos</Link>
            <Link to="/cuotas" className="btn btn-secondary" style={{ textDecoration: "none", color: "black" }}>Cuotas</Link>
            <Link to="/pagos" className="btn btn-secondary" style={{ textDecoration: "none", color: "black" }}>Registro Pagos</Link>
            <Link to="/gastos" className="btn btn-secondary" style={{ textDecoration: "none", color: "black" }}>Gastos</Link>
            <Link to="/movimientos" className="btn btn-secondary" style={{ textDecoration: "none", color: "black" }}>Movimientos</Link>
            <Link to="/reportes" className="btn btn-primary" style={{ textDecoration: "none" }}>Reportes</Link>
        </nav>
    );
};
