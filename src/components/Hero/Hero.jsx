import heroImage from '../../assets/img/hero-art.svg'
import heroLogo from '../../assets/img/hero-logo.svg'
import './Hero.css'

function Hero({ total, tipos, geracoes }) {
    return (
        <section className="hero">
            <div className="hero-art">
                <img src={heroImage} alt="Pokémon" />
            </div>

            <div className="hero-content">
                <img className="hero-logo"
                    src={heroLogo} alt="Pokédex logo" />
                <h1>Bem-vindo à <span className="highlight">Pokédex</span> completa</h1>
                <p>Explore todos os {total} Pokémon com dados em tempo real da PokeAPI. Busque pelo nome, filtre por tipo e descubra as estatísticas de cada um.</p>

                <div className="hero-buttons">
                    <a href="#grid" className="btn btn-primary">Ver agora</a>
                    <a href="https://pokeapi.co" target="_blank" rel="noreferrer" className="btn btn-secondary">PokeAPI</a>
                </div>

                <div className="hero-stats">
                    <div>
                        <span className="stat-label">POKÉMON</span>
                        <span className="stat-value">{total}</span>
                    </div>
                    <div>
                        <span className="stat-label">TIPOS</span>
                        <span className="stat-value">{tipos}</span>
                    </div>
                    <div>
                        <span className="stat-label">GERAÇÕES</span>
                        <span className="stat-value">{geracoes}</span>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero