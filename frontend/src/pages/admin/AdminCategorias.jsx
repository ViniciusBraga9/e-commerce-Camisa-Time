import { NavLink } from 'react-router-dom'
import { Caminho } from '../../components/Interface'

export default function AdminCategorias() {
  return (
    <div className="container pagina">
      <Caminho atual="Categorias" anteriores={[{ nome: 'Administração', para: '/admin' }]} />
      <div className="admin-topo">
        <h1>Categorias</h1>
        <nav className="admin-nav" aria-label="Áreas do painel">
          <NavLink to="/admin/produtos">Produtos</NavLink>
          <NavLink to="/admin/categorias">Categorias</NavLink>
          <NavLink to="/admin/pedidos">Pedidos</NavLink>
        </nav>
      </div>
      <p className="suave">O gerenciamento de categorias será implementado em breve.</p>
    </div>
  )
}
