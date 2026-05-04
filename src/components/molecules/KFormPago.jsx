import { useState } from "react";
import { KInput } from "../atoms/KInput";
import { KButton } from "../atoms/KButton";
import { updateCuotaEstadoK, createMovimientoK } from "../../services/KApi.service";

export const KFormPago = () => {
    const [form, setForm] = useState({
        cuota_id: "",
        valor: "",
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        // Actualizamos la cuota a 'pagada' y registramos el ingreso
        await updateCuotaEstadoK(form.cuota_id, "pagada");
        await createMovimientoK({ tipo: "ingreso", valor: form.valor, fecha: new Date() });
        alert("Pago registrado con éxito");
    };

    return (
        <form onSubmit={handleSubmit}>
            <KInput label="ID Cuota" name="cuota_id" onChange={handleChange} />
            <KInput label="Valor" name="valor" type="number" onChange={handleChange} />
            <KButton text="Registrar Pago" type="submit" />
        </form>
    );
};
