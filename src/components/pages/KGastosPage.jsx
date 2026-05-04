import { useState } from "react";
import { KFormGasto } from "../molecules/KFormGasto";
import { KTableGastos } from "../organisms/KTableGastos";
import { KTableMovimientos } from "../organisms/KTableMovimientos";

// Página: KGastosPage
// Permite registrar gastos operativos y consultar el historial de movimientos.
// Al registrar un gasto, se crea automáticamente un movimiento de tipo 'egreso'.
export const KGastosPage = () => {
    const [reload, setReload] = useState(0);

    return (
        <div>
            <h1>Gestión de Gastos Operativos</h1>
            <p>Registra y clasifica los gastos de la microfinanciera. Cada gasto genera un movimiento de egreso.</p>

            <KFormGasto onCreated={() => setReload(r => r + 1)} />

            <hr />
            <h2>Gastos Registrados</h2>
            <KTableGastos key={`g-${reload}`} />

            <hr />
            <h2>Movimientos Generados</h2>
            <KTableMovimientos key={`m-${reload}`} />
        </div>
    );
};
