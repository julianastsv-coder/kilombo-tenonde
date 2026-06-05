import "./BlogSection.css";

export default function BlogSection() {
  return (
    <section className="blog-section">

      <div className="blog-container">

        {/* ================= TÍTULO ================= */}
        <h2 className="blog-title">
          Blog / Notícias
        </h2>

        {/* ================= PRIMEIRA PARTE ================= */}
        <div className="blog-block">

          {/* FAIXA DE DESTAQUE */}
          <div className="blog-heading-wrapper">
            <h3 className="blog-heading">
              COSMOANGOLINHA 2026
            </h3>
          </div>

          {/* ================= DATA E LOCAL ================= */}
          <p className="blog-date">

            <span className="blog-date-item">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" />
              </svg>
              Agosto de 2026
            </span>

            <span className="blog-separator">
              |
            </span>

            <span className="blog-date-item">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 6-9 12-9 12S3 16 3 10a9 9 0 1 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              Bonfim, Bahia, Brasil
            </span>

          </p>

          {/* ================= TEXTO ================= */}
          <p className="blog-description">
            Um encontro mais curto e intimista, focado na cosmologia africana
            e na Capoeira Angola. Perfeito para quem deseja uma experiência
            concentrada da cultura Kilombo.
          </p>

          {/* ================= LISTA ================= */}
          <ul className="blog-list">

            <li>
              3 a 4 dias de workshops imersivos
            </li>

            <li>
              Treinamento diário de Capoeira Angola
            </li>

            <li>
              Sessões de cosmologia africana
            </li>

            <li>
              Refeições e alojamento comunitários
            </li>

          </ul>

          {/* ================= INSCRIÇÕES ================= */}
          <p className="blog-registration">
            Inscrições abertas: junho de 2026
          </p>

        </div>

        {/* ================= SEGUNDA PARTE ================= */}
        <div className="blog-block">

          <div className="blog-heading-wrapper">
           <h3 className="blog-heading-secondary">
           RETIROS DE GRUPO PROGRAMADOS
           </h3>
          </div>

          <h4 className="blog-subtitle">
            Venham em grupo, mantenham-se em sintonia com a natureza.
          </h4>

          <p className="blog-description-secondary">
            Esses retiros são oferecidos em conjunto com o calendário regular
            de estadias em Kilombo. Cada um reserva espaço compartilhado em
            áreas para barracas, camas em dormitórios e acomodações na casa,
            para que possamos receber grupos sem fechar a fazenda para outros
            hóspedes, após a equipe de Kilombo confirmar a solicitação.
          </p>

          {/* ================= BOTÃO ================= */}
          <button className="blog-button">
            Veja os próximos retiros
          </button>

        </div>

      </div>

    </section>
  );
}