import PokemonCard from '../PokemonCard/PokemonCard'
import './PokemonGrid.css'

function PokemonGrid({ pokemons, aoClicarCard }) {
  return (
    <div className="pokemon-grid">
      {pokemons.map((p) => (
        <PokemonCard key={p.id} pokemon={p} aoClicar={aoClicarCard} />
      ))}
    </div>
  )
}

export default PokemonGrid