import logo from '../assets/logo.png'
import { FaInstagram, FaLinkedin, FaWhatsapp } from 'react-icons/fa'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-brand">
        <div className="brand footer-logo">
          <img src={logo} alt="TankFleet" />
          <h1>
            TANK<span>FLEET</span>
          </h1>
        </div>

        <p>
          O ERP completo para gestão de abastecimento interno, controle
          de estoque, veículos, abastecimentos e consumo de combustível.
        </p>

        <div className="socials">
          {/* Depois colocamos os links reais */}
          <a href="#">
            <FaInstagram size={20} />
          </a>

          <a href="#">
            <FaLinkedin size={20} />
          </a>

          <a
            href="https://wa.me/5554999797889"
            target="_blank"
            rel="noreferrer"
          >
            <FaWhatsapp size={20} />
          </a>
        </div>
      </div>

      <div className="footer-col">
        <h3>NAVEGAÇÃO</h3>

        <a href="#inicio">Início</a>
        <a href="#solucoes">Soluções</a>
        <a href="#recursos">Recursos</a>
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

        <a
          href="https://wa.me/5554999797889"
          target="_blank"
          rel="noreferrer"
        >
          👨‍💼 Comercial
          <br />
          Joacir
          <br />
          (54) 99979-7889
        </a>

        <br />

        <a
          href="https://wa.me/5554981322278"
          target="_blank"
          rel="noreferrer"
        >
          💻 Desenvolvimento
          <br />
          Luís Felipe
          <br />
          (54) 98132-2278
        </a>

        <br />

        <a>📍 Passo Fundo - RS</a>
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