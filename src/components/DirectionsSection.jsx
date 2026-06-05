import "./DirectionsSection.css";

export default function DirectionsSection() {
  return (
    <section className="directions-section">

      {/* TÍTULO */}
      <h2 className="directions-title">
        Como chegar
      </h2>

      {/* SUBTÍTULO */}
      <div className="directions-subtitle">

        <h3 className="directions-subtitle-title">
          Centro eco-educacional Kilombo Tenondê
        </h3>

        <p className="directions-subtitle-text">
          Rodovia BA 542, KM 23. Povoado de Bonfim, Guérem
          <br />
          Valença-BA, 45413-970. Bahia, Brasil
        </p>

      </div>

      {/* GRID */}
      <div className="directions-grid">

        {/* COLUNA 01 */}
        <div className="directions-column">

          {/* TÍTULO DA CAIXA */}
          <div className="directions-box-title">
            <h3>
              Chegando até Valença
            </h3>
          </div>

          {/* CONTEÚDO */}
          <div className="directions-items">

            {/* ITEM 01 */}
            <div className="directions-item">

              <img
                src="/images/ferry.jpg"
                alt="Ferry"
                className="directions-image"
              />

              <div>

                <h4 className="directions-item-title">
                  De ônibus (via Ferry Boat)
                </h4>

                <p className="directions-item-text">
                  Saindo de Salvador, pegue o Ferry Boat até Bom Despacho
                  (Itaparica). De lá, embarque em um ônibus direto para Valença.
                </p>

              </div>

            </div>

            {/* ITEM 02 */}
            <div className="directions-item">

              <img
                src="/images/onibus1.jpg"
                alt="Ônibus"
                className="directions-image"
              />

              <div>

                <h4 className="directions-item-title">
                  Sem Ferry Boat (ônibus direto)
                </h4>

                <p className="directions-item-text">
                  Há a opção de ônibus direto de Salvador para Valença
                  pela empresa Águia Branca.
                </p>

              </div>

            </div>

            {/* ITEM 03 */}
            <div className="directions-item">

              <img
                src="/images/maps.png"
                alt="Mapa"
                className="directions-image"
              />

              <div>

                <h4 className="directions-item-title">
                  De carro próprio
                </h4>

                <p className="directions-item-text">
                  Vindo pela BA-001, entre na cidade e siga em direção
                  à saída para a BA-542.
                </p>

              </div>

            </div>

          </div>

        </div>





        {/* COLUNA 02 */}
        <div className="directions-column">

          {/* TÍTULO DA CAIXA */}
          <div className="directions-box-title">
            <h3>
              Chegando ao Kilombo
            </h3>
          </div>

          {/* CONTEÚDO */}
          <div className="directions-items">

            {/* ITEM 01 */}
            <div className="directions-item">

              <img
                src="/images/onibus2.jpg"
                alt="Ônibus"
                className="directions-image"
              />

              <div>

                <h4 className="directions-item-title">
                  De ônibus
                </h4>

                <p className="directions-item-text">
                  Na rodoviária de Valença, pegue o ônibus para
                  o Povoado de Bonfim.
                </p>

              </div>

            </div>

            {/* ITEM 02 */}
            <div className="directions-item">

              <img
                src="/images/kombi.jpg"
                alt="Kombi"
                className="directions-image"
              />

              <div>

                <h4 className="directions-item-title">
                  De Kombi
                </h4>

                <p className="directions-item-text">
                  Kombis saem da Feira de Valença até Bonfim.
                </p>

              </div>

            </div>

            {/* ITEM 03 */}
            <div className="directions-item">

              <img
                src="/images/taxi.webp"
                alt="Táxi"
                className="directions-image"
              />

              <div>

                <h4 className="directions-item-title">
                  De Táxi
                </h4>

                <p className="directions-item-text">
                  Táxi de Valença até o Povoado de Bonfim,
                  opção comum no final do dia.
                </p>

              </div>

            </div>

            {/* ITEM 04 */}
            <div className="directions-item">

              <img
                src="/images/maps.png"
                alt="Mapa"
                className="directions-image"
              />

              <div>

                <h4 className="directions-item-title">
                  De carro próprio
                </h4>

                <p className="directions-item-text">
                  Siga pela BA-524 até o Povoado de Bonfim.
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}