import "./StatsSection.css";

export default function StatsSection() {
  return (
    <section className="stats-section">

      <div className="stats-container">

        {/* ITEM 01 */}
        <div className="stats-item">
          <h2 className="stats-number">+ 50</h2>

          <p className="stats-text">
            Hectares de terra
            <br />
            preservada
          </p>
        </div>

        {/* ITEM 02 */}
        <div className="stats-item">
          <h2 className="stats-number">+ 1000</h2>

          <p className="stats-text">
            Voluntários de
            <br />
            todo o mundo
          </p>
        </div>

        {/* ITEM 03 */}
        <div className="stats-item">
          <h2 className="stats-number">+ 50</h2>

          <p className="stats-text">
            Espécies de
            <br />
            plantas nativas
          </p>
        </div>

        {/* ITEM 04 */}
        <div className="stats-item">
          <h2 className="stats-number">09</h2>

          <p className="stats-text">
            Anos de impacto
            <br />
            na comunidade
          </p>
        </div>

      </div>

    </section>
  );
}