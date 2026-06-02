import "./VolunteerSection.css";

export default function VolunteerSection() {

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Inscrição enviada com sucesso!");
  };

  return (
    <section className="volunteer-section">

      {/* TÍTULO */}
      <div className="volunteer-header">

        <h2 className="volunteer-title">
          Seja um voluntário
        </h2>

        <p className="volunteer-description">
          Junte-se a nós na Bahia, Brasil, para uma experiência
          <br />
          transformadora de aprendizado e trabalho comunitário.
        </p>

      </div>



      {/* CONTEÚDO */}
      <div className="volunteer-content">


        {/* COLUNA ESQUERDA */}
        <div>

          <h3 className="volunteer-side-title">
            O que esperar
          </h3>


          <div className="volunteer-info">

            <p>
              <strong>Duração:</strong> Mínimo de 2 semanas,
              idealmente de 1 a 3 meses.
            </p>

            <p>
              <strong>Acomodação:</strong> Quarto compartilhado
              em nossa casa comunitária.
            </p>

            <p>
              <strong>Refeições:</strong> 3 refeições orgânicas
              diárias incluídas.
            </p>

            <p>
              <strong>Custo:</strong> US$ 15 por dia
              (inclui acomodação e refeições)
            </p>

            <p>
              <strong>O trabalho inclui:</strong> agroflorestamento,
              bioconstrução, trabalho comunitário e atividades culturais.
            </p>

          </div>



          {/* CARD */}
          <div className="volunteer-whatsapp-card">

            <h4 className="volunteer-whatsapp-title">
              Prefere conversar diretamente?
            </h4>

            <p className="volunteer-whatsapp-text">
              Envie uma mensagem para Cobra Mansa no WhatsApp
              para perguntas rápidas sobre voluntariado.
            </p>

            <button className="volunteer-whatsapp-button">
              WhatsApp
            </button>

          </div>

        </div>



        {/* FORMULÁRIO */}
        <form
          onSubmit={handleSubmit}
          className="volunteer-form"
        >

          <h3 className="volunteer-form-title">
            Formulário de inscrição
          </h3>



          {/* GRID */}
          <div className="volunteer-grid">


            {/* NOME */}
            <div>

              <label className="volunteer-label">
                Seu nome *
              </label>

              <input
                type="text"
                required
                placeholder="Digite seu nome completo..."
                className="volunteer-input"
              />

            </div>



            {/* EMAIL */}
            <div>

              <label className="volunteer-label">
                Endereço de email *
              </label>

              <input
                type="email"
                required
                placeholder="Digite seu endereço de e-mail..."
                className="volunteer-input"
              />

            </div>



            {/* TELEFONE */}
            <div>

              <label className="volunteer-label">
                Telefone / WhatsApp *
              </label>

              <input
                type="text"
                required
                placeholder="Digite seu telefone"
                className="volunteer-input"
              />

            </div>



            {/* PAÍS */}
            <div>

              <label className="volunteer-label">
                País de origem *
              </label>

              <input
                type="text"
                required
                placeholder="...."
                className="volunteer-input"
              />

            </div>



            {/* DATA CHEGADA */}
            <div>

              <label className="volunteer-label">
                Data estimada de chegada *
              </label>

              <input
                type="date"
                required
                className="volunteer-input"
              />

            </div>



            {/* DATA PARTIDA */}
            <div>

              <label className="volunteer-label">
                Data estimada de partida *
              </label>

              <input
                type="date"
                required
                className="volunteer-input"
              />

            </div>

          </div>



          {/* MENSAGEM */}
          <div className="volunteer-message">

            <label className="volunteer-label">
              Conte-nos sobre você *
            </label>

            <textarea
              required
              placeholder="Fale sobre sua experiência, interesses e motivação..."
              className="volunteer-textarea"
            />

          </div>



          {/* BOTÃO */}
          <button
            type="submit"
            className="volunteer-submit"
          >
            Enviar inscrição
          </button>

        </form>

      </div>

    </section>
  );
}