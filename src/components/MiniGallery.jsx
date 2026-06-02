import "./MiniGallery.css";

export default function MiniGallery() {
  return (
    <section className="mini-gallery-section">

      {/* GALERIA */}
      <div className="mini-gallery-grid">

        <img
          src="/images/galeria1.png"
          alt="Galeria 1"
          className="mini-gallery-image"
        />

        <img
          src="/images/galeria2.png"
          alt="Galeria 2"
          className="mini-gallery-image"
        />

        <img
          src="/images/galeria3.png"
          alt="Galeria 3"
          className="mini-gallery-image"
        />

        <img
          src="/images/galeria4.png"
          alt="Galeria 4"
          className="mini-gallery-image"
        />

      </div>
    </section>
  );
}