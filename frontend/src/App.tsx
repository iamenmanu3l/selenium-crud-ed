import { useState, useEffect } from "react";
import { CreateProductForm } from "./components/CreateProductForm";
import { EditProductDialog } from "./components/EditProductDialog";
import { DeleteProductDialog } from "./components/DeleteProductDialog";
import { ProductList } from "./components/ProductList";
import { LoginPage } from "./pages/LoginPage";

import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct
} from "@/api/products";

import type { Product } from "@/api/products";
import Header from "./components/Header";

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [editing, setEditing] = useState<Product | null>(null);
  const [deleting, setDeleting] = useState<Product | null>(null);

  const loadProducts = async () => {
    const data = await getProducts();
    setProducts(data);
  };

  const token = localStorage.getItem("token");

  if (!token) {
    return <LoginPage onLogin={() => window.location.reload()} />;
  }

  useEffect(() => {
    loadProducts();
  }, []);

  return (
    <div className="max-w-2xl mx-auto mt-10">
      <Header />
      <h1 className="text-3xl font-bold mb-4">Productos</h1>

      <CreateProductForm
        onSubmit={async (productData) => {
          await createProduct(productData);
          await loadProducts();
        }}
      />

      <ProductList
        products={products}
        onEdit={(p) => setEditing(p as Product)}
        onDelete={(p) => setDeleting(p as Product)}
      />

      {editing && (
        <EditProductDialog
          open={true}
          product={editing}
          onClose={() => setEditing(null)}
          onUpdate={async (data) => {
            await updateProduct(editing.id, data);
            setEditing(null);
            await loadProducts();
          }}
        />
      )}

      {deleting && (
        <DeleteProductDialog
          open={true}
          onClose={() => setDeleting(null)}
          onConfirm={async () => {
            await deleteProduct(deleting.id);
            setDeleting(null);
            await loadProducts();
          }}
        />
      )}
    </div>
  );
}
