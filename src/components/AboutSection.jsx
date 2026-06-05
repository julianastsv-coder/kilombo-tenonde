import "./AboutSection.css";

export default function AboutSection() {
  return (
    <section className="about-section">

      {/* TEXTO */}
      <div className="about-container">

        <h2 className="about-title">
          Quem somos
        </h2>

        <div className="about-text">

          <p>
            Kilombo Tenondé é um centro ecoeducacional localizado
            na Bahia, Brasil, dedicado à preservação e promoção
            do patrimônio afro-brasileiro por meio de programas
            educacionais, agricultura sustentável e iniciativas culturais.
          </p>

          <p>
            Fundado pelo renomado mestre de Capoeira Angola,
            Mestre Cobra Mansa, nosso quilombo serve como um
            espaço de convivência onde as tradições ancestrais
            se encontram com soluções contemporâneas para criar
            um modelo sustentável de vida comunitária.
          </p>

          <p>
            O termo "quilombo" tem raízes históricas profundas
            no Brasil. Durante a época da escravidão, os quilombos
            eram assentamentos de pessoas que fugiam e estabeleciam
            comunidades livres e autossuficientes. Hoje, o Quilombo
            Tenondé revive esse espírito de autonomia, resistência
            cultural e conexão com a terra.
          </p>

        </div>
      </div>

      {/* IMAGENS */}
      <div className="about-images">

        <img
          src="/images/ft1-tela01.jpeg"
          alt="Imagem 1"
          className="about-image"
        />

        <img
          src="/images/ft2-tela01.jpeg"
          alt="Imagem 2"
          className="about-image"
        />

        <img
          src="/images/ft3-tela01.jpeg"
          alt="Imagem 3"
          className="about-image"
        />

      </div>
    </section>
  );
}