import "./HeaderTela2.css";

export default function Header() {
  return (
    <header className="header">

      {/* NAVBAR */}
      <nav className="navbar">
        <ul className="navbar-menu">

          <li>
            <a href="#quem-somos">Quem somos</a>
          </li>

          <li>
            <a href="#ofertamos">O que ofertamos</a>
          </li>

          <li>
            <a href="#onde-estamos">Onde estamos</a>
          </li>

        </ul>
      </nav>

      {/* LINHA MARROM */}
      <div className="header-line"></div>

      {/* HERO */}
      <section className="hero-section">

        {/* IMAGEM DE FUNDO */}
        <img
          src="/images/banner01.png"
          alt="Background"
          className="hero-background"
        />

        {/* LOGO */}
        <img
          src="/images/logo.png"
          alt="Logo"
          className="hero-logo"
        />

      </section>
    </header>
  );
}