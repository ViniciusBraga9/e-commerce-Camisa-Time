const BASE = '/api'

const CHAVE_TOKEN = 'camisa10.token'
const CHAVE_USUARIO = 'camisa10.usuario'

export function getToken() {
  return localStorage.getItem(CHAVE_TOKEN)
}

export function getUsuarioSalvo() {
  try {
    const texto = localStorage.getItem(CHAVE_USUARIO)
    return texto ? JSON.parse(texto) : null
  } catch {
    return null
  }
}

export function salvarSessao(token, usuario) {
  localStorage.setItem(CHAVE_TOKEN, token)
  localStorage.setItem(CHAVE_USUARIO, JSON.stringify(usuario))
}

export function limparSessao() {
  localStorage.removeItem(CHAVE_TOKEN)
  localStorage.removeItem(CHAVE_USUARIO)
}

async function tratarResposta(res) {
  const corpo = await res.json().catch(() => null)
  if (!res.ok) {
    if (res.status === 401) limparSessao()
    const msg = corpo?.mensagem || corpo?.message || `Erro ${res.status}`
    throw new Error(msg)
  }
  return corpo
}

export async function get(caminho) {
  const token = getToken()
  const headers = {}
  if (token) headers.Authorization = `Bearer ${token}`
  const res = await fetch(BASE + caminho, { headers })
  return tratarResposta(res)
}

export async function post(caminho, dados) {
  const token = getToken()
  const headers = { 'Content-Type': 'application/json' }
  if (token) headers.Authorization = `Bearer ${token}`
  const res = await fetch(BASE + caminho, {
    method: 'POST',
    headers,
    body: JSON.stringify(dados),
  })
  return tratarResposta(res)
}

export async function put(caminho, dados) {
  const token = getToken()
  const headers = { 'Content-Type': 'application/json' }
  if (token) headers.Authorization = `Bearer ${token}`
  const res = await fetch(BASE + caminho, {
    method: 'PUT',
    headers,
    body: JSON.stringify(dados),
  })
  return tratarResposta(res)
}

export async function patch(caminho, dados) {
  const token = getToken()
  const headers = { 'Content-Type': 'application/json' }
  if (token) headers.Authorization = `Bearer ${token}`
  const res = await fetch(BASE + caminho, {
    method: 'PATCH',
    headers,
    body: dados ? JSON.stringify(dados) : undefined,
  })
  return tratarResposta(res)
}

export async function del(caminho) {
  const token = getToken()
  const headers = {}
  if (token) headers.Authorization = `Bearer ${token}`
  const res = await fetch(BASE + caminho, { method: 'DELETE', headers })
  return tratarResposta(res)
}
