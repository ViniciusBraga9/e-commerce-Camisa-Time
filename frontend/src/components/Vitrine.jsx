import { Link } from 'react-router-dom'
import { moeda } from '../services/banco'
import Icone from './Icone'

const LIGAS = [
  { id: 'brasileirao', nome: 'Brasileirão' },
  { id: 'laliga', nome: 'La Liga' },
  { id: 'premier', nome: 'Premier League' },
  { id: 'selecoes', nome: 'Seleções' },
]

export function Ligas({ ativa = '', selecionar }) {
  return (
    <div className="ligas">
      {LIGAS.map((liga) => {
        const conteudo = (
          <>
            {['brasileirao', 'laliga', 'premier', 'selecoes'].includes(liga.id) ? (
              <img src={'/ligas/' + liga.id + '.png'} alt="" />
            ) : (
              <span className="liga-inicial" aria-hidden="true">
                {liga.nome.slice(0, 1)}
              </span>
            )}
            <span>{liga.nome}</span>
            <Icone nome={ativa === liga.id ? 'visto' : 'diagonal'} tamanho={16} />
          </>
        )
        return selecionar ? (
          <button
            key={liga.id}
            onClick={() => selecionar(ativa === liga.id ? '' : liga.id)}
            aria-pressed={ativa === liga.id}
          >
            {conteudo}
          </button>
        ) : (
          <Link key={liga.id} to={'/produtos?liga=' + liga.id}>
            {conteudo}
          </Link>
        )
      })}
    </div>
  )
}

export function ProdutoCard({ produto }) {
  return (
    <Link className="produto-card" to={'/produtos/' + produto._id}>
      <div className="foto-card">
        {produto.imagem && (
          <img
            src={produto.imagem}
            alt={'Camisa ' + (produto.nome || produto.time)}
            loading="lazy"
          />
        )}
      </div>
      <div className="card-ficha">
        <h3>{produto.nome || produto.time}</h3>
        <span>{produto.time}</span>
        <strong>{moeda(produto.preco)}</strong>
      </div>
      <span className="card-seta">
        <Icone nome="diagonal" tamanho={16} />
      </span>
    </Link>
  )
}

export function GradeProdutos({ produtos }) {
  return (
    <div className="grade-produtos">
      {produtos.map((p) => (
        <ProdutoCard key={p._id} produto={p} />
      ))}
    </div>
  )
}
