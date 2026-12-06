import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { moeda, dataCurta } from '../services/banco'
import { listarPedidos } from '../services/pedidos'
import { Caminho, Estado } from '../components/Interface'
import Icone from '../components/Icone'
import MenuCliente from '../components/MenuCliente'

export default function Pedidos() {
  const [pedidos, setPedidos] = useState([])
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    listarPedidos()
      .then((dados) => setPedidos(Array.isArray(dados) ? dados : []))
      .catch(() => setPedidos([]))
      .finally(() => setCarregando(false))
  }, [])

  return (
    <div className="container pagina">
      <Caminho atual="Meus pedidos" />
      <h1>Meus pedidos</h1>
      <MenuCliente />
      {carregando ? (
        <div className="carregando" aria-hidden="true"><span /></div>
      ) : !pedidos.length ? (
        <Estado
          icone="caixa"
          titulo="Ainda sem pedidos"
          texto="Depois de finalizar uma compra, você pode acompanhá-la aqui."
        />
      ) : (
        <div className="lista-pedidos">
          {pedidos.map((p) => (
            <Link className="pedido-linha" key={p._id} to={'/pedidos/' + p._id}>
              <div>
                <strong>{p._id.slice(-6).toUpperCase()}</strong>
                <small>{dataCurta(p.createdAt)}</small>
              </div>
              <span className={'status ' + p.status}>{p.status}</span>
              <b>{moeda(p.total)}</b>
              <Icone nome="proximo" />
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
