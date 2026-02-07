import type { ChangeEvent } from "react";

type Props = {
    searchTerm: string;
    setSearchTerm: (value: string) => void;
};

function Header({ searchTerm, setSearchTerm }: Props) {
    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(e.target.value);
    };

    return (
        <header style={{ marginBottom: "24px" }}>
            <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={handleChange}
                style={{ padding: "8px", width: "200px" }}
            />
        </header>
    );
}

export default Header;
