import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

interface Props {
  onSubmit: (data: { name: string; price: number; stock: number }) => void;
}

export function CreateProductForm({ onSubmit }: Props) {
  const [form, setForm] = useState({ name: "", price: "", stock: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validaciones
    if (!form.name || !form.price || !form.stock) {
      alert("Todos los campos son obligatorios.");
      return;
    }

    if (form.name.trim() === "") {
      alert("El nombre no puede estar vacío.");
      return;
    }

    const productData = {
      name: form.name.trim(),
      price: Number(form.price),
      stock: Number(form.stock),
    };

    // Llamar a la función pasada por props
    onSubmit(productData);

    // Limpiar formulario
    setForm({ name: "", price: "", stock: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-3 bg-gray-50 p-4 rounded-lg">
      <div>
        <Label>Nombre</Label>
        <Input
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
      </div>

      <div>
        <Label>Precio</Label>
        <Input
          type="number"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />
      </div>

      <div>
        <Label>Stock</Label>
        <Input
          type="number"
          value={form.stock}
          onChange={(e) => setForm({ ...form, stock: e.target.value })}
        />
      </div>

      <Button type="submit">Crear Producto</Button>
    </form>
  );
}
