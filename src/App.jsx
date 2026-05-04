import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { KMainLayout } from "./components/templates/KMainLayout";
import { KPersonasPage } from "./components/pages/KPersonasPage";
import { KPrestamosPage } from "./components/pages/KPrestamosPage";
import { KCuotasPage } from "./components/pages/KCuotasPage";
import { KMovimientosPage } from "./components/pages/KMovimientosPage";
import { KGastosPage } from "./components/pages/KGastosPage";
import { KReportesPage } from "./components/pages/KReportesPage";

function App() {
  return (
    // Router envuelve toda la app para habilitar la navegación
    <Router>
      {/* El Layout envuelve a las Rutas para que el Header/Navbar siempre sea visible */}
      <KMainLayout>
        <Routes>
          {/* Definimos las rutas y el componente (página) que se debe renderizar */}
          <Route path="/" element={<Navigate to="/reportes" />} />
          <Route path="/personas" element={<KPersonasPage />} />
          <Route path="/prestamos" element={<KPrestamosPage />} />
          <Route path="/cuotas" element={<KCuotasPage />} />
          <Route path="/movimientos" element={<KMovimientosPage />} />
          <Route path="/gastos" element={<KGastosPage />} />
          <Route path="/reportes" element={<KReportesPage />} />
          {/* Pagos usa el mismo form de cuotas o un modulo aparte, podemos rutearlo a movimientos por ahora */}
          <Route path="/pagos" element={<KMovimientosPage />} />
        </Routes>
      </KMainLayout>
    </Router>
  );
}

export default App;
