// src/ProductDetail.jsx
import { Link } from "react-router-dom";
import StockStatus from "./StockStatus";

// This component just focuses on how a single product is displayed.
// It doesn't care where the data came from.
function ProductDetail({ product }) {
  // If someone types a bad SKU in the URL, handle it gracefully.
  if (!product) {
    return (
      <div className="product-detail-wrapper">
        <div className="product-detail-card">
          <div className="product-detail-info">
            <h2>Product Not Found</h2>
            <p>
              We couldn&apos;t find a product that matches that SKU. It might have
              been removed or typed incorrectly.
            </p>
            <Link to="/" className="back-link">
              ← Back to inventory
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const { sku, name, qty, price, description, image } = product;

  return (
    <div className="product-detail-wrapper">
      <div className="product-detail-card">
        <div className="product-detail-image">
          {/* image comes straight from the JSON (served from /public) */}
          <img src={image} alt={name} />
        </div>

        <div className="product-detail-info">
          <h2>{name}</h2>
          <p className="product-detail-sku">SKU: {sku}</p>

          <p className="product-detail-description">{description}</p>

          <p className="product-detail-price">
            Price: <strong>${price.toFixed(2)}</strong>
          </p>

          <p>
            Quantity on hand: <strong>{qty}</strong>{" "}
            <StockStatus qty={qty} />
          </p>

          <Link to="/" className="back-link">
            ← Back to inventory
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
