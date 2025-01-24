import React, { FC, useState } from "react";
import { Input } from "antd";

interface SearchBarProps {
    onSearch: (query: string) => void; // Función para manejar la búsqueda
}

const SearchBar: FC<SearchBarProps> = ({ onSearch }) => {
    const [searchValue, setSearchValue] = useState("");

    // Maneja el cambio en el campo de búsqueda
    const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const value = event.target.value;
        setSearchValue(value);
        onSearch(value); // Llama a la función de búsqueda proporcionada por el componente padre
    };

    return (
        <Input
            placeholder="Buscar..."
            value={searchValue}
            onChange={handleSearchChange}
            style={{ marginBottom: 16, width: "100%" }}
        />
    );
};

export default SearchBar;
