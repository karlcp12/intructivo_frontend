import { KInput } from "../atoms/KInput";

export const KFilter = ({ onSearch }) => {
    return (
        <div>
            <KInput
                label="buscar"
                name="search"
                onChange={(e) => onSearch(e.target.value)}
            />
        </div>
    );
};
