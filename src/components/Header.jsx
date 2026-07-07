import logo from '../assets/logo.png'

function Header() {
  return (
    <header className="header">
      <div className="brand">
        <img src={logo} alt="TankFleet" />
        <h1>
          TANK<span>FLEET</span>
        </h1>
      </div>

      <nav className="menu">
        <a href="#inicio">Início</a>
        <a href="#solucoes">Soluções</a>
        <a href="#recursos">Recursos</a>
        <a href="#sobre">Sobre</a>
        <a href="#contato">Contato</a>
      </nav>

      <a
        className="demo-btn"
        href="https://wa.me/5554999797889?text=Olá! Gostaria de conhecer o TankFleet e agendar uma demonstração."
        target="_blank"
        rel="noreferrer"
      >
        Solicitar Demonstração →
      </a>
    </header>
  )
}

export default Header