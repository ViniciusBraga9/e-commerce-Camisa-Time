import { get, post } from './api'

export function adicionarItem(carrinho, produtos, produtoId, tamanho, quantidade) {
  const produto = produtos.find((p) => p._id === produtoId)
  if (!produto) throw new Error('Produto não encontrado.')
  const existente = carrinho.find((l) => l.produtoId === produtoId && l.tamanho === tamanho)
  const total = (existente?.quantidade || 0) + quantidade
  if (!Number.isInteger(quantidade) || quantidade < 1 || total > (produto.estoque || 999)) {
    throw new Error('A quantidade supera o estoque desse tamanho. Confira seu carrinho.')
  }
  if (existente) {
    return carrinho.map((l) =>
      l.produtoId === produtoId && l.tamanho === tamanho ? { ...l, quantidade: total } : l,
    )
  }
  return [...carrinho, { produtoId, tamanho, quantidade }]
}

export function mudarQuantidade(carrinho, produtoId, tamanho, quantidade) {
  if (quantidade === 0) {
    return carrinho.filter((l) => !(l.produtoId === produtoId && l.tamanho === tamanho))
  }
  return carrinho.map((l) =>
    l.produtoId === produtoId && l.tamanho === tamanho ? { ...l, quantidade } : l,
  )
}

export function itensDoCarrinho(carrinho, produtos) {
  return carrinho.map((item) => {
    const produto = produtos.find((p) => p._id === item.produtoId)
    return {
      ...item,
      nome: produto?.nome || produto?.time || 'Camisa indisponível',
      time: produto?.time || '',
      imagem: produto?.imagem || '',
      preco: produto?.preco || 0,
      estoque: produto?.estoque || 0,
    }
  })
}

export const totalItens = (itens) =>
  itens.reduce((soma, l) => soma + l.preco * l.quantidade, 0)

export async function criarPedido(carrinho) {
  const produtos = carrinho.map((item) => ({
    produtoId: item.produtoId,
    quantidade: item.quantidade,
    tamanho: item.tamanho,
  }))
  return post('/pedidos', { produtos })
}

export async function listarPedidos() {
  return get('/pedidos')
}

export async function buscarPedido(id) {
  return get(`/pedidos/${id}`)
}

export async function cancelarPedido(id) {
  const { patch } = await import('./api')
  return patch(`/pedidos/${id}/cancelar`)
}
