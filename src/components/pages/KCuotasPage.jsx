import { KTableCuotas } from "../organisms/KTableCuotas";

export const KCuotasPage = () => {
    return (
        <div>
            <h1>Cuotas</h1>
            <p>Lista de cuotas generadas automáticamente al crear los préstamos.</p>
            {/* Tabla que lista todas las cuotas de los clientes */}
            <KTableCuotas />
        </div>
    );
};
