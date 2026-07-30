import './TypeFilter.css'

const TIPOS = [
    'normal', 'fogo', 'agua', 'eletrico', 'planta', 'gelo',
    'lutador', 'veneno', 'terra', 'voador', 'psiquico', 'inseto',
    'pedra', 'fantasma', 'dragão', 'sombrio', 'aço', 'fada'
]

function TypeFilter({ tipoSelecionado, aoSelecionar }) {
    return (
        <div className="type-filter">
            <button className={`type-filter-button ${tipoSelecionado === 'todos' ? 'active' : ''}`} onClick={() => aoSelecionar('todos')}>
                TODOS
            </button>

            {TIPOS.map((tipo) => (
                <button key={tipo} className={`type-filter-button ${tipoSelecionado === tipo ? 'active' : ''}`} onClick={() => aoSelecionar(tipo)}>
                    {tipo.toUpperCase()}
                </button>
            ))}
        </div>
    )
}

export default TypeFilter