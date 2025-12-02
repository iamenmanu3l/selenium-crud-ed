import { useState } from "react";
import { register } from "@/api/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";

export function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (password !== password2) {
      alert("Las contraseñas no coinciden");
      return;
    }

    await register({ email, password });
    alert("Usuario creado, ahora puedes iniciar sesión");
  };

  return (
    <div className="flex justify-center mt-20">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Registrarse</CardTitle>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="grid gap-4">

            <div>
              <Label>Email</Label>
              <Input 
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <Label>Contraseña</Label>
              <Input 
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div>
              <Label>Repetir Contraseña</Label>
              <Input 
                type="password"
                value={password2}
                onChange={(e) => setPassword2(e.target.value)}
              />
            </div>

            <Button type="submit" className="w-full">
              Crear cuenta
            </Button>

          </form>
        </CardContent>
      </Card>
    </div>
  );
}
