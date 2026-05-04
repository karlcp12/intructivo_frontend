import { useState } from "react";
import { KFormPrestamo } from "../molecules/KFormPrestamo";
import { KTablePrestamos } from "../organisms/KTablePrestamos";
import { KTableCuotas } from "../organisms/KTableCuotas";

// Página: KPrestamosPage
// Muestra el formulario de préstamos y las tablas de préstamos y cuotas asociadas.
// Al crear un préstamo, se recargan ambas tablas.
export const KPrestamosPage = () => {
    // Con un contador de recarga forzamos que los organismos se redispongan
    const [reload, setReload] = useState(0);

    return (
        <div>
            <h1>Préstamos</h1>
            <p>Crea préstamos asociados a clientes. Las cuotas se generan automáticamente en el backend.</p>

            {/* onCreated incrementa el contador, lo que re-monta los organismos */}
            <KFormPrestamo onCreated={() => setReload(r => r + 1)} />

            <hr />
            <h2>Préstamos Activos</h2>
            {/* key={reload} hace que React destruya y vuelva a crear el componente, forzando fetchData */}
            <KTablePrestamos key={`p-${reload}`} />

            <hr />
            <h2>Cuotas Generadas</h2>
            <KTableCuotas key={`c-${reload}`} />
        </div>
    );
};
