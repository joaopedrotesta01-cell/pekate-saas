import { useState } from "react";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Copy, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

export default function PostGenerator() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ topic: "", audience: "", funnel: "" });
  const [output, setOutput] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    setTimeout(() => {
      setOutput({
        post: `🚀 Como escolher a ferramenta certa de automação para seu time de vendas?

Nos últimos anos, o mercado de Sales Tech explodiu. Mas com tantas opções, como escolher?

Aqui vão 3 perguntas essenciais:

1️⃣ Sua ferramenta se integra com seu CRM atual?
Automação só funciona se conversa com seu stack existente.

2️⃣ Seu time consegue usar sem treinamento extenso?
Complexidade mata adoção. Simples > Completo.

3️⃣ Você consegue medir ROI claramente?
Se não dá pra quantificar o impacto, não vale o investimento.

💡 Dica extra: Teste com um squad pequeno primeiro. Escale depois de validar.

Qual sua maior dificuldade ao escolher ferramentas para vendas? 👇`,
        cta: "Comente abaixo e vamos trocar experiências! 💬"
      });
      setLoading(false);
      toast.success("Post gerado com sucesso!");
    }, 2000);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Copiado!");
  };

  return (
    <Layout>
      <div className="space-y-8 max-w-4xl">
        <div>
          <Button
            variant="ghost"
            onClick={() => navigate("/agentes/marketing")}
            className="mb-4"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Voltar
          </Button>
          <div className="flex items-center gap-3 mb-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary/80">
              <Sparkles className="h-6 w-6 text-primary-foreground" />
            </div>
            <h1 className="text-4xl font-bold text-foreground">Post Generator</h1>
          </div>
          <p className="text-lg text-muted-foreground">
            Gere posts otimizados para redes sociais
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Parâmetros do Post</CardTitle>
            <CardDescription>Defina o tema e público-alvo</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="topic">Tema / Palavra-chave *</Label>
                <Input
                  id="topic"
                  value={formData.topic}
                  onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                  placeholder="Ex: Automação de vendas"
                  required
                />
              </div>
              <div>
                <Label htmlFor="audience">Público *</Label>
                <Input
                  id="audience"
                  value={formData.audience}
                  onChange={(e) => setFormData({ ...formData, audience: e.target.value })}
                  placeholder="Ex: Líderes de vendas B2B"
                  required
                />
              </div>
              <div>
                <Label htmlFor="funnel">Estágio do Funil *</Label>
                <Select
                  value={formData.funnel}
                  onValueChange={(value) => setFormData({ ...formData, funnel: value })}
                  required
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione o estágio" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="awareness">Consciência (Topo)</SelectItem>
                    <SelectItem value="consideration">Consideração (Meio)</SelectItem>
                    <SelectItem value="decision">Decisão (Fundo)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button type="submit" size="lg" className="w-full" disabled={loading}>
                {loading ? "Gerando..." : "Gerar Post"}
              </Button>
            </form>
          </CardContent>
        </Card>

        {output && (
          <Card>
            <CardHeader>
              <CardTitle>Post Gerado</CardTitle>
              <CardDescription>Revise e customize conforme necessário</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4 p-6 border border-border rounded-lg bg-accent/30">
                <div className="flex justify-end">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => copyToClipboard(output.post + "\n\n" + output.cta)}
                  >
                    <Copy className="h-4 w-4 mr-2" />
                    Copiar tudo
                  </Button>
                </div>
                <div>
                  <h3 className="font-semibold mb-3 text-sm text-muted-foreground">TEXTO DO POST</h3>
                  <p className="text-sm whitespace-pre-line">{output.post}</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-3 text-sm text-muted-foreground">CALL-TO-ACTION</h3>
                  <p className="text-sm font-medium text-primary">{output.cta}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" className="flex-1">Editar</Button>
                <Button className="flex-1">Exportar</Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </Layout>
  );
}
