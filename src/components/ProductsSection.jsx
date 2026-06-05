import "./ProductsSection.css";

export default function ProductsSection() {
  return (
    <section className="products-section">

      {/* ================= TÍTULO ================= */}
      <h2 className="products-title">
        Nossos produtos
      </h2>

      {/* ================= GRID ================= */}
      <div className="products-grid">

        {/* PRODUTO 01 */}
        <div className="product-card">

          <img
            src="/images/t2-produto1.jpeg"
            alt="Produto 01"
            className="product-image"
          />

          <h3 className="product-name">
            Produto 01
          </h3>

          <p className="product-description">
            descrição, informações, etc
            etcdescrição, informações, etc
            etcdescrição, informações, etc
            etcdescrição, informações, etc
            etcdescrição, informações, etc
          </p>

          <h4 className="product-price">
            Valor: XXR$,00
          </h4>

          <button className="product-button">

            adicionar ao carrinho

            <span className="product-button-icon">
              +
            </span>

          </button>
        </div>



        {/* PRODUTO 02 */}
        <div className="product-card">

          <img
            src="/images/t2-produto2.jpeg"
            alt="Produto 02"
            className="product-image"
          />

          <h3 className="product-name">
            Produto 02
          </h3>

          <p className="product-description">
            descrição, informações, etc
            etcdescrição, informações, etc
            etcdescrição, informações, etc
            etcdescrição, informações, etc
            etcdescrição, informações, etc
          </p>

          <h4 className="product-price">
            Valor: XXR$,00
          </h4>

          <button className="product-button">

            adicionar ao carrinho

            <span className="product-button-icon">
              +
            </span>

          </button>
        </div>



        {/* PRODUTO 03 */}
        <div className="product-card">

          <img
            src="/images/t2-produto3.jpeg"
            alt="Produto 03"
            className="product-image"
          />

          <h3 className="product-name">
            Produto 03
          </h3>

          <p className="product-description">
            descrição, informações, etc
            etcdescrição, informações, etc
            etcdescrição, informações, etc
            etcdescrição, informações, etc
            etcdescrição, informações, etc
          </p>

          <h4 className="product-price">
            Valor: XXR$,00
          </h4>

          <button className="product-button">

            adicionar ao carrinho

            <span className="product-button-icon">
              +
            </span>

          </button>
        </div>



        {/* PRODUTO 04 */}
        <div className="product-card">

          <img
            src="/images/t2-produto4.jpeg"
            alt="Produto 04"
            className="product-image"
          />

          <h3 className="product-name">
            Produto 04
          </h3>

          <p className="product-description">
            descrição, informações, etc
            etcdescrição, informações, etc
            etcdescrição, informações, etc
            etcdescrição, informações, etc
            etcdescrição, informações, etc
          </p>

          <h4 className="product-price">
            Valor: XXR$,00
          </h4>

          <button className="product-button">

            adicionar ao carrinho

            <span className="product-button-icon">
              +
            </span>

          </button>
        </div>

      </div>
    </section>
  );
}