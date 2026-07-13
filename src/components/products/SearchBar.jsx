import { FaSearch } from 'react-icons/fa'

function SearchBar({ query, onQueryChange }) {
  return (
    <div className="search-bar">
      <span aria-hidden="true">
        <FaSearch />
      </span>
      <label className="sr-only" htmlFor="product-search">
        Buscar productos
      </label>
      <input
        id="product-search"
        placeholder="Buscar por nombre, categoría o descripción..."
        type="search"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
      />
    </div>
  )
}

export default SearchBar
