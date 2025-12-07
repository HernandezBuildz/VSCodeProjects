// src/App.jsx
import "./App.css";
import InventoryList from "./InventoryList";
import inventoryData from "./inventory.json";
import storeLogo from "./assets/store-logo.jpg";
import ProductDetail from "./ProductDetail";
import { Routes, Route, useParams } from "react-router-dom";

function App() {
  const storeName = "Hernandez Family Grocers";

  return (
    <div className="app-wrapper">
      <header className="app-header">
        <div className="store-branding">
          <img
            src={storeLogo}
            alt={`${storeName} logo`}
            className="store-logo"
          />
          <div>
            <h1 className="store-name">{storeName}</h1>
            <p className="store-tagline">
              Fresh inventory overview at a glance.
            </p>
          </div>
        </div>
      </header>

      <main className="app-main">
        {/* Routes swap out just the main content while header/footer stay the same */}
        <Routes>
          {/* Home page: the inventory table like before */}
          <Route
            path="/"
            element={
              <section className="inventory-section">
                <h2>Current Inventory</h2>
                <InventoryList items={inventoryData} />
              </section>
            }
          />

          {/* Detail page: one product, driven by SKU in the URL */}
          <Route path="/products/:sku" element={<ProductDetailRoute />} />
        </Routes>
      </main>

      <footer className="app-footer">
        <p>
          &copy; {new Date().getFullYear()} {storeName}. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

// Little wrapper component that grabs the :sku from the URL
// and looks up the matching product from the JSON.
function ProductDetailRoute() {
  const { sku } = useParams();

  // Be a little defensive about casing.
  const normalizedSku = (sku || "").toUpperCase();

  const product = inventoryData.find(
    (item) => item.sku.toUpperCase() === normalizedSku
  );

  return <ProductDetail product={product} />;
}

export default App;
