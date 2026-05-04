import { KNavbar } from "../organisms/KNavbar";

export const KMainLayout = ({ children }) => {
    return (
        <div style={{ fontFamily: "sans-serif" }}>
            <header style={{ background: "white", color: "black", padding: "15px 20px", fontSize: "1.5rem", fontWeight: "bold", borderBottom: "1px solid black" }}>
                Sistema de Microfinanzas
            </header>

            {/* Aquí inyectamos nuestra barra de navegación */}
            <KNavbar />

            {/* Este 'main' es donde se inyectará cada página de la aplicación (Personas, Prestamos, etc) */}
            <main style={{ padding: "20px" }}>
                {children}
            </main>
        </div>
    );
};
