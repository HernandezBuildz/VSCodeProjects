import InventoryItem from "./InventoryItem";

// This renders the whole inventory table using InventoryItem for each row.
function InventoryList({ items }) {
  return (
    <table className="inventory-table">
      <thead>
        <tr>
          <th>SKU</th>
          <th>Name</th>
          <th>Quantity</th>
          <th>Price (USD)</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {items.map((item) => (
          <InventoryItem
            key={item.sku}
            sku={item.sku}
            name={item.name}
            qty={item.qty}
            price={item.price}
          />
        ))}
      </tbody>
    </table>
  );
}

export default InventoryList;
