import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { supabase } from "@/lib/supabase";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setError("E-mail ou senha inválidos.");
    } else {
      navigate("/");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background relative">
      <div className="flex-1 flex items-center justify-center w-full">
        <Card className="max-w-sm w-full shadow-lg min-h-[500px]">
          <CardHeader>
            <div className="flex justify-center mb-2">
              <img src="https://xkidyyedblnbfatwggoc.supabase.co/storage/v1/object/public/pkt-saas-images/logopkt.png" alt="Logo Pekatê" className="w-64 h-auto" />
            </div>
          </CardHeader>
          <CardContent className="p-8 pt-0">
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-1">
                  E-mail
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="seu@email.com"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  disabled={loading}
                />
              </div>
              <div>
                <label htmlFor="password" className="block text-sm font-medium mb-1">
                  Senha
                </label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Digite sua senha"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  disabled={loading}
                />
              </div>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? "Entrando..." : "Entrar"}
              </Button>
              {error && <p className="text-sm text-red-600 mt-2 text-center">{error}</p>}
            </form>
          </CardContent>
        </Card>
      </div>
      <footer className="absolute bottom-8 left-0 w-full flex justify-center items-center text-sm font-semibold text-muted-foreground">
        Desenvolvido por Pekatê Brasil ● 2025.
      </footer>
    </div>
  );
}
