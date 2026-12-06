import { useEffect, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { moeda, dataCurta } from '../services/banco'
import { buscarPedido, cancelarPedido } from '../services/pedidos'
import { Caminho, Erro } from '../components/Interface'
import MenuCliente from '../components/MenuCliente'
import Icone from '../components/Icone'
import NaoEncontrada from './NaoEncontrada'

function Detalhes({ pedido: inicial }) {
  const { state } = useLocation()
  const [pedido, setPedido] = useState(inicial)
  const [confirmar, setConfirmar] = useState(false)
  const [erro, setErro] = useState('')

  async function cancelar() {
    try {
      await cancelarPedido(pedido._id)
      setPedido({ ...pedido, status: 'cancelado' })
      setConfirmar(false)
    } catch (falha) {
      setErro(falha.message)
    }
  }

  const produtos = pedido.produtos || []

  return (
    <div className="container pagina">
      <Caminho atual={pedido._id.slice(-6).toUpperCase()} anteriores={[{ nome: 'Meus pedidos', para: '/pedidos' }]} />
      {state?.confirmado && pedido.status === 'pendente' && (
        <p className="sucesso" role="status">
          <Icone nome="visto" tamanho={17} />
          Pedido realizado com sucesso.
        </p>
      )}
      <h1>Pedido {pedido._id.slice(-6).toUpperCase()}</h1>
      <MenuCliente />
      <div className="duas-colunas">
        <section>
          <div className="pedido-status">
            <div className="titulo-linha">
              <h2>Status do pedido</h2>
              <span className={'status ' + pedido.status}>{pedido.status}</span>
            </div>
            <p>Pedido realizado em {dataCurta(pedido.createdAt)}.</p>
            {pedido.status === 'pendente' && !confirmar && (
              <button className="link" onClick={() => setConfirmar(true)}>
                Cancelar pedido
              </button>
            )}
            {confirmar && (
              <div className="confirmacao">
                <strong>Confirmar o cancelamento deste pedido?</strong>
                <div className="acoes">
                  <button className="botao secundario" onClick={() => setConfirmar(false)}>
                    Manter pedido
                  </button>
                  <button className="botao" onClick={cancelar}>
                    Confirmar cancelamento
                  </button>
                </div>
              </div>
            )}
            <Erro>{erro}</Erro>
          </div>
          <h2 className="subsecao">Itens do pedido</h2>
          <div className="lista-itens">
            {produtos.map((i) => {
              const prod = i.produtoId || {}
              return (
                <article className="linha-item" key={(prod._id || '') + i.tamanho}>
                  <div className="item-info">
                    <span className="item-nome">{prod.nome || 'Produto'}</span>
                    <small>
                      Tam. {i.tamanho} · {i.quantidade} un.
                    </small>
                  </div>
                  <strong className="item-direita">
                    {moeda((prod.preco || 0) * i.quantidade)}
                  </strong>
                </article>
              )
            })}
          </div>
        </section>
        <aside className="resumo">
          <h2>Resumo</h2>
          <div className="par">
            <span>Frete</span>
            <span>Grátis</span>
          </div>
          <div className="par total">
            <span>Total</span>
            <strong>{moeda(pedido.total)}</strong>
          </div>
        </aside>
      </div>
    </div>
  )
}

export default function Pedido() {
  const { id } = useParams()
  const [pedido, setPedido] = useState(null)
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    buscarPedido(id)
      .then((p) => setPedido(p))
      .catch(() => setPedido(null))
      .finally(() => setCarregando(false))
  }, [id])

  if (carregando)
    return (
      <div className="container pagina">
        <div className="carregando" aria-hidden="true"><span /></div>
      </div>
    )

  return pedido ? (
    <Detalhes key={id} pedido={pedido} />
  ) : (
    <NaoEncontrada titulo="Pedido não encontrado" />
  )
}
