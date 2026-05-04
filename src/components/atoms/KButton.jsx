export const KButton = ({ text, onClick, type = 'button', variant = 'primary' }) => {
    return (
        <button
            type={type}
            onClick={onClick}
            className={`btn btn-${variant}`}
        >
            {text}
        </button>
    );
};
