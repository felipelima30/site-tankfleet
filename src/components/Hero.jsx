function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-text">
        <span>GESTÃO INTELIGENTE DE COMBUSTÍVEL</span>

        <h2>
          Controle total do
          <br />
          abastecimento da
          <br />
          <strong>sua frota.</strong>
        </h2>

        <p>
          O TankFleet ajuda empresas a terem mais controle, reduzir
          custos e eliminar desperdícios no abastecimento interno, com
          ferramentas simples e eficientes.
        </p>

        <div className="hero-buttons">
          <a
            className="primary-btn"
            href="https://wa.me/5554999797889?text=Olá! Gostaria de conhecer o TankFleet e agendar uma demonstração."
            target="_blank"
            rel="noreferrer"
          >
            Quero uma demonstração →
          </a>

          <a className="secondary-btn" href="#solucoes">
            Saiba mais ↓
          </a>
        </div>

        <div className="hero-checks">
          <span>✓ Simples de usar</span>
          <span>✓ Acesso no celular</span>
          <span>✓ Segurança garantida</span>
        </div>
      </div>

      <div className="hero-preview">
        <div className="screen laptop">
          <div className="screen-top">
            <span>Dashboard</span>
            <small>TankFleet</small>
          </div>

          <div className="cards">
            <div>
              Estoque Total
              <br />
              <b>125.430 L</b>
            </div>

            <div>
              Abastecimentos
              <br />
              <b>1.248</b>
            </div>

            <div>
              Custo Médio
              <br />
              <b>R$ 5,29</b>
            </div>
          </div>

          <div className="chart"></div>

          <div className="table">
            <p>
              <span>Caminhão 15</span>
              <b>120,00 L</b>
            </p>

            <p>
              <span>Pá Carregadeira 02</span>
              <b>80,00 L</b>
            </p>
          </div>
        </div>

        <div className="phone">
          <div className="phone-header">
            Operação TankFleet
          </div>

          <div className="phone-card">
            <small>Estoque Total</small>
            <b>125.430 L</b>

            <div className="bar">
              <span></span>
            </div>
          </div>

          <div className="phone-card">
            <small>Abastecimentos hoje</small>
            <b>23</b>
          </div>

          <button>Novo Abastecimento</button>
        </div>
      </div>
    </section>
  )
}

export default Hero