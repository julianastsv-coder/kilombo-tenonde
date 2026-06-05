import "./MiniGallery.css";

export default function MiniGallery() {
  return (
    <section className="mini-gallery-section">

      {/* GALERIA */}
      <div className="mini-gallery-grid">

        <img
          src="/images/t2-img4.jpeg"
          alt="Galeria 1"
          className="mini-gallery-image"
        />

        <img
          src="/images/t2-img5.png"
          alt="Galeria 2"
          className="mini-gallery-image"
        />

        <img
          src="/images/t2-img6.jpeg"
          alt="Galeria 3"
          className="mini-gallery-image"
        />

        <img
          src="/images/t2-img51.png"
          alt="Galeria 4"
          className="mini-gallery-image"
        />

      </div>
    </section>
  );
}