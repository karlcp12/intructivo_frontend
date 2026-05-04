import { useEffect, useState } from "react";
import { KInput } from "../atoms/KInput";
import { KSelect } from "../atoms/KSelect";
import { KButton } from "../atoms/KButton";
import { createPrestamoK, getPersonasK } from "../../services/KApi.service";

// Molécula: KFormPrestamo
// Formulario para crear un préstamo asociado a un cliente (kpersona = FK).
// Al crear, el backend calcula las cuotas automáticamente.
// Campos reales de la tabla 'kprestamos':
// kfecha_prestamo, kinteres, ktiempo (plazo), kvalor_prestamo, ktipo, kpersona, kestado
export const KFormPrestamo = ({ onCreated }) => {
    const [form, setForm] = useState({
        kfecha_prestamo: new Date().toISOString().split("T")[0],
        kinteres: "",
        ktiempo: "",
        kvalor_prestamo: "",
        ktipo: "personal",
        kpersona: "",
        kestado: "activo",
    });

    // Cargamos la lista de personas para el selector de cliente (asociación)
    const [personas, setPersonas] = useState([]);
    useEffect(() => {
        getPersonasK().then(data => { if (data) setPersonas(data); });
    }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        // Calculamos el valor futuro antes de enviar al backend
        const valorFuturo = Number(form.kvalor_prestamo) * (1 + Number(form.kinteres) / 100);
        const payload = { ...form, kvalor_futuro: valorFuturo.toFixed(2) };
        const result = await createPrestamoK(payload);
        if (result) {
            alert("Préstamo creado exitosamente");
            if (onCreated) onCreated();
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "20px" }}>
            {/* Selector de cliente: asocia el préstamo a una persona existente */}
            <KSelect
                label="Cliente (Persona)"
                name="kpersona"
                options={personas.map(p => ({ label: `${p.knombres} - ${p.kidentificacion}`, value: String(p.id_kpersona) }))}
                onChange={handleChange}
            />
            <KInput label="Valor Prestado ($)" name="kvalor_prestamo" type="number" onChange={handleChange} />
            <KInput label="Interés (%)" name="kinteres" type="number" onChange={handleChange} />
            <KInput label="Plazo (meses)" name="ktiempo" type="number" onChange={handleChange} />
            <KInput label="Fecha del Préstamo" name="kfecha_prestamo" type="date" onChange={handleChange} />
            <KSelect
                label="Tipo"
                name="ktipo"
                options={[
                    { label: "Personal", value: "personal" },
                    { label: "Empresarial", value: "empresarial" },
                ]}
                onChange={handleChange}
            />
            <div style={{ gridColumn: "1 / -1" }}>
                <KButton text="Crear Préstamo" type="submit" variant="primary" />
            </div>
        </form>
    );
};
