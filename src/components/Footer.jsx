import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">

      {/* IMAGEM SUPERIOR */}
      <section className="footer-banner">

        <img
          src="/images/footer.jpg"
          alt="Kilombo"
          className="footer-banner-image"
        />

        <div className="footer-banner-overlay">
          <div className="footer-banner-box">
            <h2 className="footer-banner-title">
              O Kilombo Tenondé espera por você!
            </h2>
          </div>
        </div>

      </section>

      {/* FOOTER */}
      <section className="footer-content">

        <div className="footer-grid">

          {/* COLUNA 01 */}
          <div>

            <p className="footer-address">
              Povoado de Bonfim,
              <br />
              Guérem
              <br />
              Valença, Bahia, Brasil
              <br />
              CEP: 45400-000
            </p>

            <div className="footer-icons">

              <img
                src="/images/t3-instagram.svg"
                alt="Instagram"
                className="footer-icon"
              />

              <img
                src="/images/t3-whatsapp.svg"
                alt="WhatsApp"
                className="footer-icon"
              />

              <img
                src="/images/t3-email.svg"
                alt="E-mail"
                className="footer-icon"
              />

              <img
                src="/images/t3-local.svg"
                alt="Localização"
                className="footer-icon"
              />

            </div>

          </div>

          {/* COLUNA 02 */}
          <div>

            <h3 className="footer-subtitle">
              Links rápidos
            </h3>

            <ul className="footer-links">

              <li>
                <a href="#quem-somos">Quem somos</a>
              </li>

              <li>
                <a href="#noticias">Notícias</a>
              </li>

              <li>
                <a href="#reservas">Reservas</a>
              </li>

              <li>
                <a href="#produtos">Produtos</a>
              </li>

            </ul>

          </div>

          {/* COLUNA 03 */}
          <div>

            <h3 className="footer-subtitle">
              Boletim informativo
            </h3>

            <p className="footer-newsletter-text">
              Inscreva-se para receber atualizações sobre eventos
              e oportunidades de voluntariado.
            </p>

            <input
              type="email"
              placeholder="Seu e-mail"
              className="footer-input"
            />

            <button className="footer-button">
              Inscreva-se
            </button>

          </div>

        </div>

        <div className="footer-copyright">
          © 2026 Kilombo Tenondé. Todos os direitos reservados.
        </div>

      </section>

    </footer>
  );
}