import { Button } from "@/components/ui/button";

interface Product {
  id: string | number;
  name: string;
  price: number;
  stock: number;
}

interface Props {
  products: Product[];
  onEdit: (p: Product) => void;
  onDelete: (p: Product) => void;
}

export function ProductList({ products, onEdit, onDelete }: Props) {
  return (
    <ul className="mt-6">
      {products.map((p) => (
        <li key={p.id} className="flex justify-between items-center p-2 bg-white shadow mb-2 rounded">
          <span>{p.name} — ${p.price} — Stock: {p.stock}</span>

          <div className="flex gap-2">
            <Button onClick={() => onEdit(p)} variant="default">Editar</Button>
            <Button onClick={() => onDelete(p)} variant="destructive">Eliminar</Button>
          </div>
        </li>
      ))}
    </ul>
  );
}
