import { useRef } from "react";
import { KFormPersona } from "../molecules/KFormPersona";
import { KTablePersonas } from "../organisms/KTablePersonas";

// Página: KPersonasPage
// Esta página junta el formulario (molécula) con la tabla (organismo).
// Cuando se crea una persona, se le avisa a la tabla para que se recargue automáticamente.
export const KPersonasPage = () => {
    // useRef nos da acceso a la función fetchData de la tabla para recargarla
    const tableRef = useRef(null);

    return (
        <div>
            <h1>Personas</h1>
            <p>Registra clientes, cobradores y administradores.</p>

            {/* Al crear una persona, la tabla se recarga automáticamente */}
            <KFormPersona onCreated={() => tableRef.current?.reload()} />
            <hr />
            <KTablePersonas />
        </div>
    );
};
