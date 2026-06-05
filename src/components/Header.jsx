import "./Header.css";

export default function Header() {
  return (
    <header>
      {/* NAVBAR */}
      <nav className="navbar">
        <ul className="navbar-list">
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
      <div className="brown-line"></div>

      {/* HERO */}
      <section className="hero">

        <img
          src="/images/banner01.png"
          alt=""
          className="hero-background"
        />

        <div className="hero-overlay"></div>

        <div className="hero-content">

          <img
            src="/images/logo.png"
            alt="Logo Kilombo"
            className="hero-logo-home"
          />

        </div>
      </section>
    </header>
  );
}