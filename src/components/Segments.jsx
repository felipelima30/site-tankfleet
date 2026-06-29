import {
  Truck,
  Building2,
  Sprout,
  Pickaxe,
  Package,
  Factory,
} from 'lucide-react'

function Segments() {
  const items = [
    { icon: <Truck />, title: 'Transporte' },
    { icon: <Building2 />, title: 'Construção' },
    { icon: <Sprout />, title: 'Agronegócio' },
    { icon: <Pickaxe />, title: 'Mineração' },
    { icon: <Package />, title: 'Logística' },
    { icon: <Factory />, title: 'Indústria' },
  ]

  return (
    <section className="segments">
      <p>EMPRESAS DE DIVERSOS SEGMENTOS CONFIAM NO TANKFLEET</p>

      <div className="segments-grid">
        {items.map((item) => (
          <div className="segment-item" key={item.title}>
            <div className="segment-icon">{item.icon}</div>
            <strong>{item.title}</strong>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Segments