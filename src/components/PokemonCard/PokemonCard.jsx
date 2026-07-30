import './PokemonCard.css'
import { CORES_TIPO } from '../../utils/coresTipos'

function PokemonCard({ pokemon, aoClicar }) {
  const numero = String(pokemon.id).padStart(4, '0')
  const imagem = pokemon.sprites.other['official-artwork'].front_default
  const corPrimaria = CORES_TIPO[pokemon.types[0].type.name]

  return (
    <div
      className="pokemon-card"
      onClick={() => aoClicar(pokemon)}
      style={{ '--glow-color': corPrimaria }}
    >
      <div className="card-number">#{numero}</div>

      <div className="card-image">
        <img src={imagem} alt={pokemon.name} />
      </div>

      <h3 className="card-name">{pokemon.name}</h3>

      <div className="card-types">
        {pokemon.types.map((t) => (
          <span key={t.type.name} className={`type-badge type-${t.type.name}`}>
            {t.type.name}
          </span>
        ))}
      </div>
    </div>
  )
}

export default PokemonCard