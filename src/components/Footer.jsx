import logo from '../assets/logo.png'
import { FaInstagram, FaLinkedin, FaWhatsapp } from 'react-icons/fa'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-brand">
        <div className="brand footer-logo">
          <img src={logo} alt="TankFleet" />
          <h1>TANK<span>FLEET</span></h1>
        </div>

        <p>
          O ERP completo para gestão de abastecimento interno, controle de
          estoque, veículos e consumo de combustível.
        </p>

        <div className="socials">
          <a href="#"><FaInstagram size={20} /></a>
          <a href="#"><FaLinkedin size={20} /></a>
          <a href="https://wa.me/5554999999999" target="_blank" rel="noreferrer">
            <FaWhatsapp size={20} />
          </a>
        </div>
      </div>

      <div className="footer-col">
        <h3>NAVEGAÇÃO</h3>
        <a href="#inicio">Início</a>
        <a href="#solucoes">Soluções</a>
        <a href="#recursos">Recursos</a>
        <a href="#sobre">Sobre</a>
        <a href="#contato">Contato</a>
      </div>

      <div className="footer-col">
        <h3>RECURSOS</h3>
        <a>Controle de Estoque</a>
        <a>Gestão da Frota</a>
        <a>Financeiro</a>
        <a>Relatórios</a>
        <a>App do Frentista</a>
      </div>

      <div className="footer-col">
        <h3>CONTATO</h3>
        <a href="tel:+5554999999999">(54) 99999-9999</a>
        <a href="mailto:contato@tankfleet.com.br">contato@tankfleet.com.br</a>
        <a>Passo Fundo - RS</a>
      </div>

      <div className="footer-bottom">
        <span>© 2026 TankFleet. Todos os direitos reservados.</span>
        <div>
          <a href="#">Política de Privacidade</a>
          <a href="#">Termos de Uso</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer