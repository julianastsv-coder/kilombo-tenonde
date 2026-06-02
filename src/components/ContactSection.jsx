import "./ContactSection.css";

export default function ContactSection() {

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Mensagem enviada com sucesso!");
  };

  return (
    <section className="contact-section">

      {/* TÍTULO */}
      <h2 className="contact-title">
        Nossos contatos
      </h2>

      {/* FORMULÁRIO */}
      <form
        onSubmit={handleSubmit}
        className="contact-form"
      >

        <h3 className="contact-subtitle">
          Envie-nos uma mensagem
        </h3>



        {/* NOME */}
        <div className="contact-field">

          <label className="contact-label">
            Seu nome *
          </label>

          <input
            type="text"
            placeholder="Digite seu nome completo..."
            required
            className="contact-input"
          />

        </div>



        {/* EMAIL */}
        <div className="contact-field">

          <label className="contact-label">
            Endereço de email *
          </label>

          <input
            type="email"
            placeholder="Digite seu endereço de e-mail..."
            required
            className="contact-input"
          />

        </div>



        {/* ASSUNTO */}
        <div className="contact-field">

          <label className="contact-label">
            Assunto *
          </label>

          <select
            required
            className="contact-select"
          >

            <option value="">
              Selecione um tópico...
            </option>

            <option value="reservas">
              Reservas
            </option>

            <option value="produtos">
              Produtos
            </option>

            <option value="eventos">
              Eventos
            </option>

            <option value="voluntariado">
              Voluntariado
            </option>

          </select>

        </div>



        {/* MENSAGEM */}
        <div className="contact-field">

          <label className="contact-label">
            Mensagem *
          </label>

          <textarea
            placeholder="Diga-nos como podemos ajudá-lo..."
            required
            className="contact-textarea"
          />

        </div>



        {/* BOTÃO */}
        <button
          type="submit"
          className="contact-button"
        >
          Enviar mensagem
        </button>

      </form>

    </section>
  );
}