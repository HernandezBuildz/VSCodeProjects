// Shows a little badge indicating if the stock is low, normal, or high.
function StockStatus({ qty }) {
  let label = "In Stock";
  let statusClass = "status-normal";

  // Stock level thresholds
  if (qty <= 20) {
    label = "Low Stock";
    statusClass = "status-low";
  } else if (qty >= 50) {
    label = "High Stock";
    statusClass = "status-high";
  }

  return <span className={`stock-status ${statusClass}`}>{label}</span>;
}

export default StockStatus;
