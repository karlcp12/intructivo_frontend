import { KTableMovimientos } from "../organisms/KTableMovimientos";

export const KMovimientosPage = () => {
    return (
        <div>
            <h1>Historial de Movimientos Financieros</h1>
            <p>Registro de todos los ingresos (pagos) y egresos (préstamos y gastos operativos).</p>

            <KTableMovimientos />
        </div>
    );
};
