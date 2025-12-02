// Producto que viene desde la base de datos
export interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
}

// Producto que enviamos al crear (sin id)
export interface ProductInput {
  name: string;
  price: number;
  stock: number;
}
