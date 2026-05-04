export const KTextarea = ({ label, name, onChange }) => {
    return (
        <div>
            <label>{label}</label>
            <textarea name={name} onChange={onChange}></textarea>
        </div>
    );
};
