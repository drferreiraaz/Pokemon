import './PokemonModal.css'
import { CORES_TIPO } from '../../utils/coresTipos'

function PokemonModal({ pokemon, aoFechar }) {
  const numero = String(pokemon.id).padStart(4, '0')
  const imagem = pokemon.sprites.other['official-artwork'].front_default
  const corPrimaria = CORES_TIPO[pokemon.types[0].type.name]

  return (
    <div className="modal-overlay" onClick={aoFechar}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={aoFechar}>✕</button>

        <div className="modal-header" style={{ backgroundColor: corPrimaria }}>
          <span className="modal-number">#{numero}</span>
          <img src={imagem} alt={pokemon.name} className="modal-image" />
        </div>

                <div className="modal-body">
                    <h2 className="modal-name">{pokemon.name}</h2>

                    <div className="modal-types">
                        {pokemon.types.map((t) => (
                            <span key={t.type.name} className={`type-badge type-${t.type.name}`}>{t.type.name} </span>
                        ))}
                    </div>

                    <div className="modal-info">
                        <div className="info-box">
                            <span className="info-label">ALTURA</span>
                            <span className="info-value">{pokemon.height / 10} m</span>
                        </div>
                        <div className="info-box">
                            <span className="info-label">PESO</span>
                            <span className="info-value">{pokemon.weight / 10} kg</span>
                        </div>
                    </div>

                    <div className="modal-stats">
                        <h3>ESTATÍSTICAS BASE</h3>
                        {pokemon.stats.map((s) => (
                            <div key={s.stat.name} className="stat-row">
                                <span className="stat-name">{s.stat.name}</span>
                                <span className="stat-number">{s.base_stat}</span>
                                <div className="stat-bar-bg">
                                    <div
                                        className="stat-bar-fill"
                                        style={{ width: `${Math.min(s.base_stat, 100)}%` }}/>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default PokemonModal