import "./HeaderTela3.css";

export default function HeaderTela3() {
  return (
    <header className="header-tela3">

      {/* NAVBAR */}
      <nav className="header3-navbar">

        <ul className="header3-menu">

          <li>
            <a href="#quem-somos">
              Quem somos
            </a>
          </li>

          <li>
            <a href="#ofertamos">
              O que ofertamos
            </a>
          </li>

          <li>
            <a href="#onde-estamos">
              Onde estamos
            </a>
          </li>

        </ul>
      </nav>



      {/* LINHA MARROM */}
      <div className="header3-line"></div>



      {/* HERO */}
      <section className="header3-hero">

        {/* IMAGEM DE FUNDO */}
        <img
          src="/images/banner01.png"
          alt="Background"
          className="header3-background"
        />


        {/* LOGO */}
        <img
          src="/images/logo.png"
          alt="Logo"
          className="header3-logo"
        />

      </section>

    </header>
  );
}