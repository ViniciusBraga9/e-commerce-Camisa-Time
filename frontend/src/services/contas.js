import { post, put, salvarSessao, limparSessao, getUsuarioSalvo } from './api'

export const emailValido = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())

export async function registrar(nome, email, senha) {
  const dados = await post('/auth/registro', { nome: nome.trim(), email: email.trim(), senha })
  salvarSessao(dados.token, dados.usuario)
  return dados.usuario
}

export async function login(email, senha) {
  const dados = await post('/auth/login', { email: email.trim(), senha })
  salvarSessao(dados.token, dados.usuario)
  return dados.usuario
}

export function logout() {
  limparSessao()
}

export async function editarPerfil(nome, email, endereco) {
  const usuario = getUsuarioSalvo()
  if (!usuario) throw new Error('Entre novamente para continuar.')
  const dados = await put('/clientes/me', {
    nome: nome.trim(),
    email: email.trim(),
    endereco: endereco || undefined,
  })
  const atualizado = { ...usuario, nome: nome.trim(), email: email.trim() }
  salvarSessao(localStorage.getItem('camisa10.token'), atualizado)
  return dados
}
