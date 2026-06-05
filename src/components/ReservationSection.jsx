import "./ReservationSection.css";

export default function ReservationSection() {
  return (
    <section className="reservation-section">

      {/* TÍTULO */}
      <h2 className="reservation-title">
        Reservas
      </h2>

      {/* TEXTO */}
      <p className="reservation-text">
        Para reservar sua estadia no Kilombo Tenondé,
        acesse nosso link no Airbnb
      </p>

      {/* GRID */}
      <div className="reservation-grid">

        {/* CARD 01 */}
        <div className="reservation-card">

          <div className="reservation-image-wrapper">

            <img
              src="/images/t2-Reservas.png"
              alt="Acomodação 01"
              className="reservation-image"
            />

            <span className="reservation-favorite">
              ❤️
            </span>

            <div className="reservation-pagination">
              ● ● ●
            </div>

          </div>

          <div className="reservation-content">

            <h3 className="reservation-name">
              Acomodação 01
            </h3>

            <p className="reservation-rating">
              ★ 4.83
            </p>

            <p className="reservation-description">
              descrição, informações, etc
              etcdescrição, informações, etc
              etcdescrição, informações, etc
              etcdescrição, informações, etc
              etcdescrição, informações, etc
            </p>

          </div>
        </div>

        {/* CARD 02 */}
        <div className="reservation-card">

          <div className="reservation-image-wrapper">

            <img
              src="/images/t2-Reservas.png"
              alt="Acomodação 02"
              className="reservation-image"
            />

            <span className="reservation-favorite">
              ❤️
            </span>

            <div className="reservation-pagination">
              ● ● ●
            </div>

          </div>

          <div className="reservation-content">

            <h3 className="reservation-name">
              Acomodação 02
            </h3>

            <p className="reservation-rating">
              ★ 4.80
            </p>

            <p className="reservation-description">
              descrição, informações, etc
              etcdescrição, informações, etc
              etcdescrição, informações, etc
              etcdescrição, informações, etc
              etcdescrição, informações, etc
            </p>

          </div>
        </div>

        {/* CARD 03 */}
        <div className="reservation-card">

          <div className="reservation-image-wrapper">

            <img
              src="/images/t2-Reservas.png"
              alt="Acomodação 03"
              className="reservation-image"
            />

            <span className="reservation-favorite">
              ❤️
            </span>

            <div className="reservation-pagination">
              ● ● ●
            </div>

          </div>

          <div className="reservation-content">

            <h3 className="reservation-name">
              Acomodação 03
            </h3>

            <p className="reservation-rating">
              ★ 4.89
            </p>

            <p className="reservation-description">
              descrição, informações, etc
              etcdescrição, informações, etc
              etcdescrição, informações, etc
              etcdescrição, informações, etc
              etcdescrição, informações, etc
            </p>

          </div>
        </div>

        {/* CARD 04 */}
        <div className="reservation-card">

          <div className="reservation-image-wrapper">

            <img
              src="/images/t2-Reservas.png"
              alt="Acomodação 04"
              className="reservation-image"
            />

            <span className="reservation-favorite">
              ❤️
            </span>

            <div className="reservation-pagination">
              ● ● ●
            </div>

          </div>

          <div className="reservation-content">

            <h3 className="reservation-name">
              Acomodação 04
            </h3>

            <p className="reservation-rating">
              ★ 4.83
            </p>

            <p className="reservation-description">
              descrição, informações, etc
              etcdescrição, informações, etc
              etcdescrição, informações, etc
              etcdescrição, informações, etc
              etcdescrição, informações, etc
            </p>

          </div>
        </div>

      </div>
    </section>
  );
}