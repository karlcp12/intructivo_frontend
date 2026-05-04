import { useState } from "react";
import { KInput } from "../atoms/KInput";
import { KButton } from "../atoms/KButton";
import { createGastoK, createMovimientoK } from "../../services/KApi.service";

// Molécula KFormGasto
// Registra un gasto operativo y genera automáticamente un movimiento de tipo 'egreso'.
// Campos de la tabla 'kgastos': kfecha, kdetalle, kvalor, kestado
export const KFormGasto = ({ onCreated }) => {
    const [form, setForm] = useState({
        kfecha: new Date().toISOString().split("T")[0],
        kdetalle: "",
        kvalor: "",
        kestado: "activo",
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        // 1. Crear el gasto
        const result = await createGastoK(form);
        // 2. Crear el movimiento de egreso asociado
        if (result) {
            await createMovimientoK({ kfecha: form.kfecha, kvalor: form.kvalor, ktipo: "egreso", kestado: "activo" });
            alert("Gasto registrado y movimiento de egreso creado");
            if (onCreated) onCreated();
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "20px" }}>
            <KInput label="KFecha" name="kfecha" type="date" onChange={handleChange} />
            <KInput label="KValor ($)" name="kvalor" type="number" onChange={handleChange} />
            <KInput label="Detalle del gasto" name="kdetalle" onChange={handleChange} />
            <div style={{ gridColumn: "1 / -1" }}>
                <KButton text="Registrar Gasto" type="submit" variant="primary" />
            </div>
        </form>
    );
};
