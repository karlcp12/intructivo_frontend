// Átomo: KSelect
// Renderiza un campo <select> con etiqueta, opciones y el atributo 'name'
// para que el handleChange del formulario pueda identificar qué campo se modificó.

export const KSelect = ({ label, name, options, onChange }) => {
    return (
        <div className="input-group">
            <label>{label}</label>
            {/* El atributo name es clave para que e.target.name funcione en handleChange */}
            <select name={name} onChange={onChange} style={{ padding: "8px", border: "1px solid #d1d5db", borderRadius: "4px" }}>
                <option value="">-- Seleccionar --</option>
                {options.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                        {opt.label}
                    </option>
                ))}
            </select>
        </div>
    );
};
