import { get, post, put, del } from './api'

export async function listarProdutos(params) {
  const query = params ? '?' + new URLSearchParams(params).toString() : ''
  return get('/produtos' + query)
}

export async function buscarProduto(id) {
  return get(`/produtos/${id}`)
}

export async function criarProduto(dados) {
  return post('/produtos', dados)
}

export async function editarProduto(id, dados) {
  return put(`/produtos/${id}`, dados)
}

export async function excluirProduto(id) {
  return del(`/produtos/${id}`)
}

export async function listarPedidosAdmin() {
  return get('/pedidos')
}

export async function atualizarStatusPedido(id, status) {
  return put(`/pedidos/${id}`, { status })
}

export async function listarClientes() {
  return get('/clientes')
}

const TRANSICOES = {
  pendente: ['confirmado', 'cancelado'],
  confirmado: ['enviado', 'cancelado'],
  enviado: ['entregue', 'cancelado'],
  entregue: [],
  cancelado: [],
}

export function statusDisponiveis(statusAtual) {
  return TRANSICOES[statusAtual] || []
}
