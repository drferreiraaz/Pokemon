import { useState, useEffect, useRef } from 'react'
import Hero from './components/Hero/Hero'
import PokemonGrid from './components/PokemonGrid/PokemonGrid'
import SearchBar from './components/SearchBar/SearchBar'
import TypeFilter from './components/TypeFilter/TypeFilter'
import PokemonModal from './components/PokemonModal/PokemonModal'
import { TRADUCAO_TIPOS } from './utils/tipos'
import './App.css'

const LIMITE = 20
const TOTAL_POKEMONS = 1025

function App() {
  const [busca, setBusca] = useState('')
  const [tipoSelecionado, setTipoSelecionado] = useState('todos')
  const [pokemons, setPokemons] = useState([])
  const [loading, setLoading] = useState(true)
  const [offset, setOffset] = useState(0)
  const [carregandoMais, setCarregandoMais] = useState(false)
  const [pokemonSelecionado, setPokemonSelecionado] = useState(null)
  const carregandoRef = useRef(false)

  const [pokemonsPorTipo, setPokemonsPorTipo] = useState([])
  const [carregandoTipo, setCarregandoTipo] = useState(false)

  const sentinelaRef = useRef(null)
  const jaCarregou = useRef(false)

  async function carregarPokemons(offsetAtual) {
    if (carregandoRef.current) return
    carregandoRef.current = true
    setCarregandoMais(true)

    const res = await fetch(
      `https://pokeapi.co/api/v2/pokemon?limit=${LIMITE}&offset=${offsetAtual}`
    )
    const data = await res.json()

    const detalhes = await Promise.all(
      data.results.map(async (p) => {
        const detalheRes = await fetch(p.url)
        return detalheRes.json()
      })
    )

    // remove variações/formas com id acima de 1025 (Mega Evolução, formas alternativas etc)
    const detalhesValidos = detalhes.filter((p) => p.id <= TOTAL_POKEMONS)

    setPokemons((anteriores) => [...anteriores, ...detalhesValidos])
    setOffset(offsetAtual + LIMITE)
    setLoading(false)
    setCarregandoMais(false)
    carregandoRef.current = false
  }

  // carregamento inicial 
  useEffect(() => {
    if (jaCarregou.current) return
    jaCarregou.current = true

    carregarPokemons(0)
  }, [])

  // observer do scroll infinito
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entradas) => {
        const estaVisivel = entradas[0].isIntersecting
        const aindaTemMais = offset < TOTAL_POKEMONS
        const buscaOuFiltroAtivo = busca !== '' || tipoSelecionado !== 'todos'

        if (estaVisivel && aindaTemMais && !carregandoMais && !buscaOuFiltroAtivo) {
          carregarPokemons(offset)
        }
      },
      {
        threshold: 0.1,
        rootMargin: '400px',
      }
    )

    if (sentinelaRef.current) {
      observer.observe(sentinelaRef.current)
    }

    return () => observer.disconnect()
  }, [offset, carregandoMais, busca, tipoSelecionado])

  // busca completa por tipo (todos os pokémon daquele tipo, não só os carregados)
  useEffect(() => {
    async function buscarPorTipo() {
      if (tipoSelecionado === 'todos') {
        setPokemonsPorTipo([])
        return
      }

      setCarregandoTipo(true)
      const tipoEmIngles = TRADUCAO_TIPOS[tipoSelecionado]

      const res = await fetch(`https://pokeapi.co/api/v2/type/${tipoEmIngles}`)
      const data = await res.json()

      const detalhes = await Promise.all(
        data.pokemon.map(async (item) => {
          const detalheRes = await fetch(item.pokemon.url)
          return detalheRes.json()
        })
      )

      // remove variações/formas com id acima de 1025 também aqui
      const detalhesValidos = detalhes.filter((p) => p.id <= TOTAL_POKEMONS)

      detalhesValidos.sort((a, b) => a.id - b.id)
      setPokemonsPorTipo(detalhesValidos)
      setCarregandoTipo(false)
    }

    buscarPorTipo()
  }, [tipoSelecionado])

  const listaBase = tipoSelecionado === 'todos' ? pokemons : pokemonsPorTipo

  const pokemonsFiltrados = listaBase.filter((p) => {
    const termo = busca.toLowerCase()
    const nomeCombina = p.name.toLowerCase().includes(termo)
    const numeroCombina = String(p.id).includes(termo)
    return nomeCombina || numeroCombina
  })

  const estaCarregando = tipoSelecionado === 'todos' ? loading : carregandoTipo
  const temFiltroAtivo = busca !== '' || tipoSelecionado !== 'todos'

  function limparFiltros() {
    setBusca('')
    setTipoSelecionado('todos')
  }

  return (
    <div className="app">
      <Hero total={1025} tipos={18} geracoes={9} />

      <section id="grid">
        <h2 className="section-title">Todos os Pokémon</h2>

        <SearchBar valor={busca} aoMudar={setBusca} />
        <TypeFilter tipoSelecionado={tipoSelecionado} aoSelecionar={setTipoSelecionado} />

        <div className="results-bar">
          <span className="results-count">
            {tipoSelecionado === 'todos'
              ? `${TOTAL_POKEMONS} pokémons`
              : `${pokemonsFiltrados.length} ${pokemonsFiltrados.length === 1 ? 'pokémon' : 'pokémons'}`}
          </span>

          {temFiltroAtivo && (
            <button className="clear-filters-btn" onClick={limparFiltros}>
              ✕ Limpar filtros
            </button>
          )}
        </div>

        <div className="filters-divider" />

        {estaCarregando ? (
          <p>Carregando...</p>
        ) : (
          <PokemonGrid
            pokemons={pokemonsFiltrados}
            aoClicarCard={setPokemonSelecionado}
          />
        )}

        <div ref={sentinelaRef} style={{ height: '20px' }}>
          {carregandoMais && <p>Carregando mais...</p>}
        </div>
      </section>

      {pokemonSelecionado && (
        <PokemonModal
          pokemon={pokemonSelecionado}
          aoFechar={() => setPokemonSelecionado(null)}
        />
      )}
    </div>
  )
}

export default App