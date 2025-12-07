// src/InventoryItem.jsx
import { Link } from "react-router-dom";
import StockStatus from "./StockStatus";

// This is one row in the inventory table.
function InventoryItem({ sku, name, qty, price }) {
  return (
    <tr>
      <td>{sku}</td>
      <td>
        {/* Clicking the name takes you to the detail page for that SKU */}
        <Link to={`/products/${sku}`} className="inventory-link">
          {name}
        </Link>
      </td>
      <td>{qty}</td>
      <td>${price.toFixed(2)}</td>
      <td>
        <StockStatus qty={qty} />
      </td>
    </tr>
  );
}

export default InventoryItem;
