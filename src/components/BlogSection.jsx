import "./BlogSection.css";

export default function BlogSection() {
  return (
    <section className="blog-section">

      <div className="blog-container">

        <h2 className="blog-title">
          Blog / Notícias
        </h2>

        {/* PRIMEIRA PARTE */}
        <div className="blog-block">

          <h3 className="blog-heading">
            COSMOANGOLINHA 2026
          </h3>

          <p className="blog-date">
            Agosto de 2026 | Bonfim, Bahia, Brasil
          </p>

          <p className="blog-description">
            Um encontro mais curto e intimista, focado na cosmologia africana
            e na Capoeira Angola. Perfeito para quem deseja uma experiência
            concentrada da cultura Kilombo.
          </p>

          <ul className="blog-list">
            <li>3 a 4 dias de workshops imersivos</li>
            <li>Treinamento diário de Capoeira Angola</li>
            <li>Sessões de cosmologia africana</li>
            <li>Refeições e alojamento comunitários</li>
          </ul>

          <p className="blog-registration">
            Inscrições abertas: junho de 2026
          </p>

        </div>

        {/* SEGUNDA PARTE */}
        <div className="blog-block">

          <h3 className="blog-heading-secondary">
            RETIROS DE GRUPO PROGRAMADOS
          </h3>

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

          <button className="blog-button">
            Veja os próximos retiros
          </button>

        </div>

      </div>

    </section>
  );
}