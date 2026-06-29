import dashboardReal from '../assets/dashboard-real.png'

function DashboardPreview() {
  return (
    <section className="dashboard-preview">
      <span>VEJA O TANKFLEET EM AÇÃO</span>

      <h2>
        Controle toda sua operação
        <br />
        em uma única plataforma
      </h2>

      <p>
        Estoque • Compras • Financeiro • Bases • Veículos • Relatórios
      </p>

      <div className="dashboard-real-wrapper">
        <img
          src={dashboardReal}
          alt="Dashboard real do sistema TankFleet"
          className="dashboard-real"
        />
      </div>
    </section>
  )
}

export default DashboardPreview