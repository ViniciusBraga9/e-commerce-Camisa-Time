import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { moeda } from '../../services/banco'
import { listarProdutos, criarProduto, editarProduto, excluirProduto } from '../../services/admin'
import { Caminho, Erro } from '../../components/Interface'
import Icone from '../../components/Icone'

const TAMANHOS = ['P', 'M', 'G', 'GG']

function camposVazios() {
  return { nome: '', time: '', preco: '', descricao: '', estoque: '0', tamanhos: TAMANHOS.join(', ') }
}

function produtoParaCampos(p) {
  return {
    nome: p.nome || '',
    time: p.time || '',
    preco: String(p.preco || ''),
    descricao: p.descricao || '',
    estoque: String(p.estoque || 0),
    tamanhos: (p.tamanhos || []).join(', '),
  }
}

function camposParaDados(campos) {
  return {
    nome: campos.nome,
    time: campos.time,
    preco: parseFloat(campos.preco) || 0,
    descricao: campos.descricao,
    estoque: parseInt(campos.estoque, 10) || 0,
    tamanhos: campos.tamanhos.split(',').map((t) => t.trim()).filter(Boolean),
  }
}

function FormProduto({ inicial, onSalvar, onCancelar, novo }) {
  const [campos, setCampos] = useState(inicial)
  const [erro, setErro] = useState('')
  const [salvando, setSalvando] = useState(false)

  function mudar(e) {
    setCampos((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function submeter(e) {
    e.preventDefault()
    setSalvando(true)
    setErro('')
    try {
      await onSalvar(camposParaDados(campos))
    } catch (falha) {
      setErro(falha.message)
      setSalvando(false)
    }
  }

  return (
    <form className="form-admin" onSubmit={submeter} noValidate>
      <div className="form-linha">
        <div className="campo">
          <label htmlFor="prod-nome">Nome</label>
          <input id="prod-nome" name="nome" value={campos.nome} onChange={mudar} placeholder="ex: Camisa Flamengo 2025" />
        </div>
        <div className="campo">
          <label htmlFor="prod-time">Time</label>
          <input id="prod-time" name="time" value={campos.time} onChange={mudar} placeholder="ex: Flamengo" />
        </div>
      </div>
      <div className="form-linha">
        <div className="campo">
          <label htmlFor="prod-preco">Preço (R$)</label>
          <input id="prod-preco" name="preco" type="number" min="0" step="0.01" value={campos.preco} onChange={mudar} placeholder="299.90" />
        </div>
        <div className="campo">
          <label htmlFor="prod-estoque">Estoque</label>
          <input id="prod-estoque" name="estoque" type="number" min="0" step="1" value={campos.estoque} onChange={mudar} />
        </div>
      </div>
      <div className="campo">
        <label htmlFor="prod-tamanhos">Tamanhos (separados por vírgula)</label>
        <input id="prod-tamanhos" name="tamanhos" value={campos.tamanhos} onChange={mudar} placeholder="P, M, G, GG" />
      </div>
      <div className="campo">
        <label htmlFor="prod-descricao">Descrição</label>
        <textarea id="prod-descricao" name="descricao" rows={2} value={campos.descricao} onChange={mudar} />
      </div>
      <Erro>{erro}</Erro>
      <div className="acoes">
        <button type="submit" className="botao" disabled={salvando}>
          {novo ? 'Criar produto' : 'Salvar alterações'}
        </button>
        <button type="button" className="botao secundario" onClick={onCancelar}>
          Cancelar
        </button>
      </div>
    </form>
  )
}

export default function AdminProdutos() {
  const [produtos, setProdutos] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [formAberto, setFormAberto] = useState(null)
  const [confirmar, setConfirmar] = useState(null)
  const [erroExcluir, setErroExcluir] = useState('')

  async function carregar() {
    try {
      const res = await listarProdutos()
      setProdutos(res.dados || res)
    } catch { /* vazio */ }
    setCarregando(false)
  }

  useEffect(() => { carregar() }, [])

  function abrirNovo() {
    setFormAberto('novo')
    setConfirmar(null)
  }

  function fechar() {
    setFormAberto(null)
  }

  async function salvarNovo(dados) {
    await criarProduto(dados)
    setFormAberto(null)
    carregar()
  }

  async function salvarEdicao(id, dados) {
    await editarProduto(id, dados)
    setFormAberto(null)
    carregar()
  }

  async function excluir(id) {
    setErroExcluir('')
    try {
      await excluirProduto(id)
      setConfirmar(null)
      carregar()
    } catch (falha) {
      setErroExcluir(falha.message)
    }
  }

  if (carregando)
    return <div className="container pagina"><div className="carregando" aria-hidden="true"><span /></div></div>

  return (
    <div className="container pagina">
      <Caminho atual="Produtos" anteriores={[{ nome: 'Administração', para: '/admin' }]} />
      <div className="admin-topo">
        <h1>Produtos</h1>
        <nav className="admin-nav" aria-label="Áreas do painel">
          <NavLink to="/admin/produtos">Produtos</NavLink>
          <NavLink to="/admin/categorias">Categorias</NavLink>
          <NavLink to="/admin/pedidos">Pedidos</NavLink>
        </nav>
        {formAberto !== 'novo' && (
          <button className="botao" onClick={abrirNovo}>
            <Icone nome="mais" tamanho={16} />
            Novo produto
          </button>
        )}
      </div>

      {formAberto === 'novo' && (
        <div className="form-admin-bloco">
          <h2 className="form-admin-titulo">Novo produto</h2>
          <FormProduto inicial={camposVazios()} onSalvar={salvarNovo} onCancelar={fechar} novo />
        </div>
      )}

      <div className="admin-tabela">
        <div className="admin-tabela-cabecalho">
          <span>Produto</span>
          <span>Time</span>
          <span>Preço</span>
          <span>Estoque</span>
          <span />
        </div>
        {produtos.map((produto) => (
          <div key={produto._id}>
            <div className="admin-linha">
              <div className="admin-produto-info">
                <div>
                  <strong>{produto.nome}</strong>
                </div>
              </div>
              <span>{produto.time}</span>
              <span>{moeda(produto.preco)}</span>
              <span>{produto.estoque} un.</span>
              <div className="admin-acoes">
                <button
                  className="icone-link"
                  title="Editar produto"
                  onClick={() => formAberto === produto._id ? fechar() : setFormAberto(produto._id)}
                >
                  <Icone nome="lapis" tamanho={17} />
                </button>
                <button
                  className="icone-link"
                  title="Excluir produto"
                  onClick={() => { setConfirmar(produto._id); setFormAberto(null) }}
                >
                  <Icone nome="lixeira" tamanho={17} />
                </button>
              </div>
            </div>

            {formAberto === produto._id && (
              <div className="form-admin-bloco">
                <h2 className="form-admin-titulo">Editar produto</h2>
                <FormProduto
                  inicial={produtoParaCampos(produto)}
                  onSalvar={(dados) => salvarEdicao(produto._id, dados)}
                  onCancelar={fechar}
                  novo={false}
                />
              </div>
            )}

            {confirmar === produto._id && (
              <div className="confirmacao-exclusao">
                <strong>Excluir &ldquo;{produto.nome}&rdquo;?</strong>
                <p className="suave">Esta ação não pode ser desfeita.</p>
                <Erro>{erroExcluir}</Erro>
                <div className="acoes">
                  <button className="botao" onClick={() => excluir(produto._id)}>
                    Confirmar exclusão
                  </button>
                  <button className="botao secundario" onClick={() => setConfirmar(null)}>
                    Cancelar
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}

        {!produtos.length && (
          <p className="admin-vazio">Nenhum produto cadastrado.</p>
        )}
      </div>
    </div>
  )
}
