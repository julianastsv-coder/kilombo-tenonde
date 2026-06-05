import "./BannerSection.css";

export default function BannerSection() {
  return (
    <section className="banner-section">

      <div className="banner-container">

        {/* IMAGEM */}
        <img
          src="/images/banner.jpeg"
          alt="Kilombo Tenondé"
          className="banner-image"
        />

      </div>

    </section>
  );
}