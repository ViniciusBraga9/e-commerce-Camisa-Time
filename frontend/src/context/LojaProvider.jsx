import { useCallback, useEffect, useState } from 'react'
import { getToken, getUsuarioSalvo, limparSessao } from '../services/api'
import { LojaContext } from './LojaContext'

const CHAVE_CARRINHO = 'camisa10.carrinho'

function lerCarrinho() {
  try {
    const texto = localStorage.getItem(CHAVE_CARRINHO)
    return texto ? JSON.parse(texto) : []
  } catch {
    return []
  }
}

function salvarCarrinho(carrinho) {
  localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(carrinho))
}

export default function LojaProvider({ children }) {
  const [usuario, setUsuario] = useState(getUsuarioSalvo)
  const [carrinho, setCarrinho] = useState(lerCarrinho)

  useEffect(() => {
    function sincronizar(evento) {
      if (evento.key === 'camisa10.token' || evento.key === 'camisa10.usuario') {
        setUsuario(getUsuarioSalvo())
      }
      if (evento.key === CHAVE_CARRINHO) {
        setCarrinho(lerCarrinho())
      }
    }
    window.addEventListener('storage', sincronizar)
    return () => window.removeEventListener('storage', sincronizar)
  }, [])

  const entrar = useCallback((usr) => {
    setUsuario(usr)
  }, [])

  const sair = useCallback(() => {
    limparSessao()
    setUsuario(null)
  }, [])

  const atualizarCarrinho = useCallback((fn) => {
    setCarrinho((atual) => {
      const novo = typeof fn === 'function' ? fn(atual) : fn
      salvarCarrinho(novo)
      return novo
    })
  }, [])

  const autenticado = !!usuario && !!getToken()

  return (
    <LojaContext.Provider
      value={{ usuario: autenticado ? usuario : null, carrinho, entrar, sair, atualizarCarrinho }}
    >
      {children}
    </LojaContext.Provider>
  )
}
