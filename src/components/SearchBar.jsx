function SearchBar({ onSearch }) {
    return (
        <input
            type="text"
            placeholder="Buscar cliente..."
            onChange={(e) => onSearch(e.target.value)}
        />
    );
}

export default SearchBar;