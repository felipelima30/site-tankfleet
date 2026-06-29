import {
  Fuel,
  Truck,
  FileText,
  Bell,
  BarChart3,
  Smartphone,
} from 'lucide-react'

function Solutions() {
  const solutions = [
    {
      icon: <Fuel />,
      title: 'Controle de Estoque',
      text: 'Acompanhe o estoque em tempo real e evite falta ou excesso de combustível.',
    },
    {
      icon: <Truck />,
      title: 'Gestão da Frota',
      text: 'Controle seus veículos, motoristas e consumo com relatórios precisos e detalhados.',
    },
    {
      icon: <FileText />,
      title: 'Financeiro',
      text: 'Gerencie compras, notas fiscais e custos por litro com total transparência.',
    },
    {
      icon: <Bell />,
      title: 'Alertas Inteligentes',
      text: 'Receba alertas de estoque baixo, consumo anormal e pendências importantes.',
    },
    {
      icon: <BarChart3 />,
      title: 'Relatórios',
      text: 'Relatórios completos e personalizáveis para apoiar decisões mais inteligentes.',
    },
    {
      icon: <Smartphone />,
      title: 'App do Frentista',
      text: 'Abasteça de forma rápida e segura direto do celular. Registro de fotos da bomba e do painel.',
    },
  ]

  return (
    <section className="solutions" id="solucoes">
      <span>NOSSAS SOLUÇÕES</span>

      <h2>Tudo que você precisa para ter mais controle</h2>

      <p className="solutions-subtitle">
        Soluções completas para gerenciar o abastecimento interno da sua empresa
        de forma prática e eficiente.
      </p>

      <div className="solutions-grid">
        {solutions.map((item) => (
          <div className="solution-card" key={item.title}>
            <div className="solution-icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        ))}
      </div>

      <a className="resources-btn" href="#recursos">
        Ver todos os recursos →
      </a>
    </section>
  )
}

export default Solutions