import { Product, ProductInput } from "@/types/types";

const API = "http://localhost:3001/products";

function authHeaders() {
  const token = localStorage.getItem("token");
  return {
    "Content-Type": "application/json",
    "Authorization": `Bearer ${token}`,
  };
}

export const getProducts = async (): Promise<Product[]> => {
  const res = await fetch(API, {
    headers: authHeaders(),
  });

  if (!res.ok) throw new Error("Unauthorized");

  return res.json();
};

export const createProduct = (data: ProductInput): Promise<Product> =>
  fetch(API, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(data),
  }).then(r => r.json());

export const updateProduct = (id: number, data: Partial<ProductInput>): Promise<Product> =>
  fetch(`${API}/${id}`, {
    method: "PUT",
    headers: authHeaders(),
    body: JSON.stringify(data),
  }).then(r => r.json());

export const deleteProduct = async (id: number) => {
  const res = await fetch(`${API}/${id}`, {
    method: "DELETE",
    headers: authHeaders(),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Error eliminando producto: ${text}`);
  }

  return res.json();
};
