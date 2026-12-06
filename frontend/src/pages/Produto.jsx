import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useLoja } from '../context/LojaContext'
import { buscarProduto } from '../services/admin'
import { adicionarItem } from '../services/pedidos'
import { moeda } from '../services/banco'
import { Caminho, Erro, Quantidade } from '../components/Interface'
import Icone from '../components/Icone'
import NaoEncontrada from './NaoEncontrada'

function Ficha({ produto }) {
  const { carrinho, atualizarCarrinho } = useLoja()
  const navegar = useNavigate()
  const [tamanho, setTamanho] = useState('')
  const [quantidade, setQuantidade] = useState(1)
  const [erro, setErro] = useState('')

  const tamanhos = produto.tamanhos || ['P', 'M', 'G', 'GG']

  function adicionar(evento) {
    evento.preventDefault()
    if (!tamanho) {
      setErro('Escolha o tamanho da camisa.')
      return
    }
    try {
      const novoCarrinho = adicionarItem(carrinho, [produto], produto._id, tamanho, quantidade)
      atualizarCarrinho(novoCarrinho)
      navegar('/carrinho', {
        state: { aviso: (produto.nome || produto.time) + ' · ' + tamanho + ' adicionada ao carrinho.' },
      })
    } catch (falha) {
      setErro(falha.message)
    }
  }

  return (
    <div className="container pagina">
      <Caminho atual={produto.nome || produto.time} anteriores={[{ nome: 'Catálogo', para: '/produtos' }]} />
      <div className="detalhe-produto">
        <div className="foto-detalhe">
          <img
            src={produto.imagem}
            alt={'Camisa ' + (produto.nome || produto.time)}
          />
        </div>
        <div className="ficha-produto">
          <h1>{produto.nome || produto.time}</h1>
          <p className="modelo">{produto.time}</p>
          <strong className="preco-grande">{moeda(produto.preco)}</strong>
          <p className="descricao">{produto.descricao}</p>
          <form onSubmit={adicionar}>
            <fieldset className="tamanhos">
              <legend>Escolha o tamanho</legend>
              <div>
                {tamanhos.map((tam) => (
                  <label key={tam}>
                    <input
                      type="radio"
                      name="tamanho"
                      value={tam}
                      checked={tamanho === tam}
                      onChange={() => {
                        setTamanho(tam)
                        setQuantidade(1)
                        setErro('')
                      }}
                    />
                    <span>{tam}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="escolha-quantidade">
              <strong>Quantidade</strong>
              <Quantidade
                valor={quantidade}
                maximo={produto.estoque || 99}
                mudar={setQuantidade}
              />
            </div>
            <Erro>{erro}</Erro>
            <button
              className="botao botao-laranja larga"
              disabled={produto.estoque === 0}
            >
              <Icone nome="sacola" />
              {produto.estoque === 0 ? 'Camisa esgotada' : 'Adicionar ao carrinho'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default function Produto() {
  const { id } = useParams()
  const [produto, setProduto] = useState(null)
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    setCarregando(true)
    buscarProduto(id)
      .then((p) => setProduto(p))
      .catch(() => setProduto(null))
      .finally(() => setCarregando(false))
  }, [id])

  if (carregando)
    return (
      <div className="container pagina">
        <div className="carregando" aria-hidden="true"><span /></div>
      </div>
    )

  return produto ? (
    <Ficha key={id} produto={produto} />
  ) : (
    <NaoEncontrada titulo="Camisa não encontrada" />
  )
}
