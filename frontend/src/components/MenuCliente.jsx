import { NavLink, useNavigate } from 'react-router-dom'
import { useLoja } from '../context/LojaContext'
import Icone from './Icone'

export default function MenuCliente() {
  const { sair } = useLoja()
  const navegar = useNavigate()

  function handleSair() {
    sair()
    navegar('/', { replace: true })
  }

  return (
    <nav className="menu-cliente" aria-label="Área do cliente">
      <NavLink to="/pedidos">
        <Icone nome="caixa" tamanho={17} />
        Meus pedidos
      </NavLink>
      <NavLink to="/perfil">
        <Icone nome="pessoa" tamanho={17} />
        Meu perfil
      </NavLink>
      <button onClick={handleSair}>
        <Icone nome="sair" tamanho={16} />
        Sair
      </button>
    </nav>
  )
}
