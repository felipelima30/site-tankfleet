import {
  ShoppingCart,
  FileText,
  Fuel,
  Database,
  BarChart3,
  CircleDollarSign,
} from 'lucide-react'

function Process() {
  const steps = [
    { icon: <ShoppingCart />, title: 'Compra de Combustível', text: 'Registro da compra e entrada no sistema.' },
    { icon: <FileText />, title: 'Entrada da Nota Fiscal', text: 'Lançamento da nota e associação ao tanque.' },
    { icon: <Fuel />, title: 'Abastecimento', text: 'Abastecimento realizado pelo frentista.' },
    { icon: <Database />, title: 'Baixa Automática', text: 'O estoque é atualizado em tempo real.' },
    { icon: <BarChart3 />, title: 'Relatórios', text: 'Informações completas para tomada de decisão.' },
    { icon: <CircleDollarSign />, title: 'Economia', text: 'Mais controle, menos desperdício e maior lucratividade.' },
  ]

  return (
    <section className="process" id="recursos">
      <span>COMO FUNCIONA</span>

      <h2>Um processo simples que gera economia</h2>

      <div className="process-grid">
        {steps.map((step) => (
          <div className="process-card" key={step.title}>
            <div className="process-icon">{step.icon}</div>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Process