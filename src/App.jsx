import React, { useState } from "react";
import ProductList from "./components/ProductList";
import CartTable from "./components/CartTable";
import AddProductModal from "./components/AddProductModal";
import Navbar from "./components/NavBar";

const App = () => {
  const [isModalOpen, setModalOpen] = useState(false);

  return (
    <div className="container mx-auto p-6">
      <Navbar />

      {/* Right-aligned Add Product button */}
      <div className="flex justify-end">
        <button
          className="mb-6 mt-10 bg-green-500 text-white px-4 py-2 rounded"
          onClick={() => setModalOpen(true)}
        >
          Add Product
        </button>
      </div>

      <ProductList />
      <CartTable />
      {isModalOpen && <AddProductModal onClose={() => setModalOpen(false)} />}
    </div>
  );
};

export default App;