import "./ValuesSection.css";

export default function ValuesSection() {
  return (
    <section className="values-section">

      <h2 className="values-title">
        Nossos valores
      </h2>

      <div className="values-grid">

        <div className="value-card">
          <img
            src="/images/icone01-tela01.png"
            alt="Sustentabilidade"
            className="value-icon"
          />

          <h3 className="value-heading">
            Sustentabilidade
          </h3>

          <p className="value-text">
            Praticamos e ensinamos métodos de agricultura
            orgânica que respeitam e regeneram a terra para
            as gerações futuras.
          </p>
        </div>

        <div className="value-card">
          <img
            src="/images/icone02-tela01.png"
            alt="Comunidade"
            className="value-icon"
          />

          <h3 className="value-heading">
            Comunidade
          </h3>

          <p className="value-text">
            Acreditamos no poder da colaboração e do apoio
            mútuo, criando redes que transcendem fronteiras
            e culturas.
          </p>
        </div>

        <div className="value-card">
          <img
            src="/images/icone03-tela01.png"
            alt="Educação"
            className="value-icon"
          />

          <h3 className="value-heading">
            Educação
          </h3>

          <p className="value-text">
            Oferecemos formação prática sobre agricultura
            ecológica, tradições culturais e sustentabilidade
            ambiental.
          </p>
        </div>

        <div className="value-card">
          <img
            src="/images/icone04-tela01.png"
            alt="Cultura"
            className="value-icon"
          />

          <h3 className="value-heading">
            Cultura
          </h3>

          <p className="value-text">
            Preservamos e celebramos as tradições afro-brasileiras,
            incluindo a capoeira, a música, a dança e as práticas
            espirituais.
          </p>
        </div>

        <div className="value-card">
          <img
            src="/images/icone06-tela01.png"
            alt="Justiça Social"
            className="value-icon"
          />

          <h3 className="value-heading">
            Justiça Social
          </h3>

          <p className="value-text">
            Defendemos a equidade, a inclusão e o empoderamento
            de comunidades historicamente marginalizadas.
          </p>
        </div>

        <div className="value-card">
          <img
            src="/images/icone05-tela01.png"
            alt="Conexão"
            className="value-icon"
          />

          <h3 className="value-heading">
            Conexão
          </h3>

          <p className="value-text">
            Promovemos relações profundas entre as pessoas
            e a natureza, reconhecendo nossa interdependência.
          </p>
        </div>

      </div>

    </section>
  );
}