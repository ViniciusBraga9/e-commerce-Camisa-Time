import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { moeda, dataCurta } from '../../services/banco'
import { listarPedidosAdmin, atualizarStatusPedido, statusDisponiveis } from '../../services/admin'
import { Caminho, Erro } from '../../components/Interface'
import Icone from '../../components/Icone'

const FILTROS = ['Todos', 'pendente', 'confirmado', 'enviado', 'entregue', 'cancelado']

export default function AdminPedidos() {
  const [todosPedidos, setTodosPedidos] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [filtro, setFiltro] = useState('Todos')
  const [aberto, setAberto] = useState(null)
  const [erro, setErro] = useState('')

  async function carregar() {
    try {
      const dados = await listarPedidosAdmin()
      setTodosPedidos(Array.isArray(dados) ? dados : [])
    } catch { /* vazio */ }
    setCarregando(false)
  }

  useEffect(() => { carregar() }, [])

  const pedidos = filtro === 'Todos'
    ? todosPedidos
    : todosPedidos.filter((p) => p.status === filtro)

  async function mudarStatus(pedidoId, novoStatus) {
    setErro('')
    try {
      await atualizarStatusPedido(pedidoId, novoStatus)
      setAberto(null)
      carregar()
    } catch (falha) {
      setErro(falha.message)
    }
  }

  if (carregando)
    return <div className="container pagina"><div className="carregando" aria-hidden="true"><span /></div></div>

  return (
    <div className="container pagina">
      <Caminho atual="Pedidos" anteriores={[{ nome: 'Administração', para: '/admin' }]} />
      <div className="admin-topo">
        <h1>Pedidos</h1>
        <nav className="admin-nav" aria-label="Áreas do painel">
          <NavLink to="/admin/produtos">Produtos</NavLink>
          <NavLink to="/admin/categorias">Categorias</NavLink>
          <NavLink to="/admin/pedidos">Pedidos</NavLink>
        </nav>
      </div>

      <div className="admin-filtros" role="group" aria-label="Filtrar por status">
        {FILTROS.map((f) => (
          <button
            key={f}
            className={`admin-filtro-btn ${filtro === f ? 'ativo' : ''}`}
            onClick={() => { setFiltro(f); setAberto(null); setErro('') }}
          >
            {f === 'Todos' ? 'Todos' : f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <div className="admin-tabela">
        <div className="admin-tabela-cabecalho admin-tabela-cab-pedido">
          <span>Pedido</span>
          <span>Cliente</span>
          <span>Data</span>
          <span>Status</span>
          <span>Total</span>
          <span />
        </div>

        {pedidos.map((p) => {
          const proximos = statusDisponiveis(p.status)
          const cliente = p.clienteId
          return (
            <div key={p._id}>
              <div className="admin-linha admin-linha-pedido">
                <strong className="admin-pedido-id">{p._id.slice(-6).toUpperCase()}</strong>
                <span>{typeof cliente === 'object' ? cliente?.nome : '—'}</span>
                <span>{dataCurta(p.createdAt)}</span>
                <span className={'status ' + p.status}>{p.status}</span>
                <span>{moeda(p.total)}</span>
                <button
                  className="icone-link"
                  title={proximos.length ? 'Alterar status' : 'Status final'}
                  disabled={!proximos.length}
                  onClick={() => { setAberto(aberto === p._id ? null : p._id); setErro('') }}
                >
                  <Icone nome={proximos.length ? 'lapis' : 'visto'} tamanho={17} />
                </button>
              </div>

              {aberto === p._id && (
                <div className="admin-status-painel">
                  <div className="admin-status-acoes">
                    <span className="suave">Alterar para:</span>
                    {proximos.map((s) => (
                      <button
                        key={s}
                        className={`botao ${s === 'cancelado' ? 'secundario' : ''}`}
                        onClick={() => mudarStatus(p._id, s)}
                      >
                        {s.charAt(0).toUpperCase() + s.slice(1)}
                      </button>
                    ))}
                  </div>
                  <Erro>{erro}</Erro>
                </div>
              )}
            </div>
          )
        })}

        {!pedidos.length && (
          <p className="admin-vazio">Nenhum pedido {filtro !== 'Todos' ? 'com status "' + filtro + '"' : ''}.</p>
        )}
      </div>
    </div>
  )
}
