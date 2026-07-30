import './SearchBar.css'

function SearchBar({ valor, aoMudar }) {
    return (
        <div className="search-bar">
            <input type="text" placeholder="Buscar por nome ou número..."  value={valor} onChange={(e) => aoMudar(e.target.value)}/>
        </div>
    )
}

export default SearchBar