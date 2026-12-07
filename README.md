# Pokémon

Uma Pokédex interativa desenvolvida com **React** e **PokéAPI**, criada para explorar os Pokémon, consultar suas informações e descobrir seus tipos e atributos em uma interface visual e intuitiva.

🔗 **Acesse a aplicação:** https://pokemon-henna-one.vercel.app/

---

## Sobre o projeto

O projeto apresenta uma coleção de Pokémon organizada em cards, com informações obtidas diretamente da [PokéAPI](https://pokeapi.co/). A interface permite navegar pela coleção, pesquisar Pokémon, filtrar por tipo e abrir uma visualização detalhada de cada criatura.

A aplicação considera os **1.025 Pokémon das nove gerações principais** e utiliza carregamento progressivo para apresentar os resultados.

## Funcionalidades

- **Listagem de Pokémon:** cards com imagem oficial, número, nome e tipos.
- **Busca:** pesquisa por nome ou número.
- **Filtro por tipo:** navegação pelos 18 tipos.
- **Rolagem infinita:** carregamento progressivo conforme a navegação.
- **Detalhes do Pokémon:** modal com imagem, número, tipos, altura, peso e estatísticas base.
- **Identidade visual por tipo:** cores associadas ao tipo principal.
- **Integração com a PokéAPI:** consulta de dados diretamente na API pública.

## Tecnologias utilizadas

| Tecnologia | Utilização |
| --- | --- |
| React 19 | Construção da interface e gerenciamento de estado |
| JavaScript | Lógica da aplicação e integração com a API |
| Vite | Ambiente de desenvolvimento e build |
| CSS | Estilização e identidade visual |
| PokéAPI | Fonte dos dados dos Pokémon |

## Como executar o projeto

### Pré-requisitos

- Node.js **20.19+** ou **22.12+**
- npm

### 1. Clone o repositório

```bash
git clone https://github.com/Dferreiraz/Pokemon.git
```

### 2. Acesse a pasta

```bash
cd Pokemon
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Inicie o servidor

```bash
npm run dev
```

Acesse o endereço indicado no terminal.

### Outros comandos

```bash
npm run build    # Gera a versão de produção
npm run preview  # Executa uma prévia da build
npm run lint     # Analisa o código com ESLint
```

## Estrutura do projeto

```text
Pokemon/
├── public/
├── src/
│   ├── assets/
│   │   └── img/
│   ├── components/
│   │   ├── Hero/
│   │   ├── PokemonCard/
│   │   ├── PokemonGrid/
│   │   ├── PokemonModal/
│   │   ├── SearchBar/
│   │   └── TypeFilter/
│   ├── utils/
│   │   ├── coresTipos.js
│   │   └── tipos.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## API

Os dados são fornecidos pela **[PokéAPI](https://pokeapi.co/)**, uma API REST pública e gratuita sobre o universo Pokémon.

- Documentação: https://pokeapi.co/docs/v2

## Objetivo

Este projeto faz parte dos meus estudos e prática em desenvolvimento Front-End, com foco em construção de interfaces com React, consumo de APIs, gerenciamento de estados e organização de componentes.

---

Desenvolvido por **Dferreiraz**.
