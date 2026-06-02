import "./ExperienceSection.css";

export default function ExperienceSection() {
  return (
    <section className="experience-section">

      {/* TÍTULO */}
      <h2 className="experience-title">
        Experiências
      </h2>

      {/* GRID */}
      <div className="experience-grid">

        {/* CARD 01 */}
        <div className="experience-card">

          <h3 className="experience-card-title">
            Programa de
            <br />
            Voluntariado
          </h3>

          <p className="experience-card-text">
            Hospede-se e trabalhe em nossa fazenda de 80 hectares
            na Bahia. Aprenda permacultura, agroflorestamento e
            vida sustentável enquanto contribui para nossa comunidade.
          </p>

          <img
            src="/images/experiencia1.png"
            alt="Voluntariado"
            className="experience-image"
          />

        </div>


        {/* CARD 02 */}
        <div className="experience-card">

          <h3 className="experience-card-title">
            Capoeira
            <br />
            Angola
          </h3>

          <p className="experience-card-text">
            Treine com o Mestre Cobra Mansa, fundador da FICA.
            Treinamento diário às 6h da manhã. Todos os níveis
            são bem-vindos.
          </p>

          <img
            src="/images/experiencia2.png"
            alt="Capoeira"
            className="experience-image"
          />

        </div>


        {/* CARD 03 */}
        <div className="experience-card experience-card-green">

          <h3 className="experience-card-title experience-card-title-light">
            Cosmoangola
          </h3>

          <p className="experience-card-text experience-card-text-light">
            Evento anual em janeiro que reúne pessoas de todo o
            mundo para aprender sobre cosmologia africana,
            agricultura sustentável e práticas indígenas.
          </p>

          <img
            src="/images/experiencia3.png"
            alt="Cosmoangola"
            className="experience-image"
          />

        </div>

      </div>
    </section>
  );
}