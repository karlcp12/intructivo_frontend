import { useState } from "react";
import { KInput } from "../atoms/KInput";
import { KSelect } from "../atoms/KSelect";
import { KButton } from "../atoms/KButton";
import { createPersonaK } from "../../services/KApi.service";

// Molécula: KFormPersona
// Agrupa átomos (KInput, KSelect, KButton) para formar un formulario de registro.
// Al enviar, llama al servicio createPersonaK que hace POST /api/personas.
// Los campos coinciden exactamente con las columnas de la tabla 'kpersonas':
// kidentificacion, knombres, kdireccion, ktelefono, kcalificacion, krol, kobservacion, kpassword
export const KFormPersona = ({ onCreated }) => {
    const [form, setForm] = useState({
        kidentificacion: "",
        knombres: "",
        kdireccion: "",
        ktelefono: "",
        kcalificacion: "buena",
        krol: "cliente",
        kobservacion: "",
        kpassword: "",
        kestado: 1,
    });

    // handleChange: actualiza el estado del formulario cada vez que el usuario escribe
    // Spread operator (...form) conserva los valores previos, solo cambia el campo modificado
    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault(); // evita que la página se recargue al enviar el formulario
        const result = await createPersonaK(form);
        if (result) {
            alert("Persona registrada exitosamente");
            if (onCreated) onCreated(); // avisa al padre para que recargue la tabla
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "20px" }}>
            <KInput label="Identificación" name="kidentificacion" onChange={handleChange} />
            <KInput label="Nombres completos" name="knombres" onChange={handleChange} />
            <KInput label="Dirección" name="kdireccion" onChange={handleChange} />
            <KInput label="Teléfono" name="ktelefono" onChange={handleChange} />
            <KInput label="Contraseña" name="kpassword" type="password" onChange={handleChange} />
            <KInput label="Observación" name="kobservacion" onChange={handleChange} />

            {/* KSelect es un átomo que renderiza un <select> con opciones */}
            <KSelect
                label="Rol"
                name="krol"
                options={[
                    { label: "Cliente", value: "cliente" },
                    { label: "Administrador", value: "administrador" },
                    { label: "Cobrador", value: "cobrador" },
                ]}
                onChange={handleChange}
            />
            <KSelect
                label="Calificación"
                name="kcalificacion"
                options={[
                    { label: "Buena", value: "buena" },
                    { label: "Regular", value: "regular" },
                    { label: "Mala", value: "mala" },
                ]}
                onChange={handleChange}
            />

            <div style={{ gridColumn: "1 / -1" }}>
                <KButton text="Guardar Persona" type="submit" variant="primary" />
            </div>
        </form>
    );
};
