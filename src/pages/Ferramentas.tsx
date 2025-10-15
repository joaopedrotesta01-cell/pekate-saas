import { Layout } from "@/components/Layout";
import { AgentCard } from "@/components/AgentCard";
import { Brain, ArrowLeft, Database, Mic } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function Ferramentas() {
  const navigate = useNavigate();

  return (
    <Layout>
      <div className="space-y-8">
        <div>
          <Button
            variant="ghost"
            onClick={() => navigate("/")}
            className="mb-4"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Voltar
          </Button>
          <h1 className="text-4xl font-bold text-foreground mb-2">Ferramentas</h1>
          <p className="text-lg text-muted-foreground">
            Ferramentas especializadas para otimizar seus processos.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AgentCard
            title="Banco de Cases FDC"
            description="Acesse cases de sucesso de clientes de toda a rede da Fundação Dom Cabral. Explore cases organizados por setor, segmento e resultado para inspirar suas estratégias."
            icon={<Database className="h-6 w-6" />}
            onClick={() => navigate("/workspace/banco-cases")}
          />
          <AgentCard
            title="Gerar Case com Inteligência Artificial"
            description="Transforme documentos, relatórios e informações em cases estruturados automaticamente. Nossa IA analisa seu conteúdo e gera cases profissionais prontos para uso."
            icon={<Brain className="h-6 w-6" />}
            onClick={() => navigate("/workspace/banco-cases?ai=true")}
          />
          <AgentCard
            title="Relatórios Automáticos de Reuniões"
            description="Transcreva automaticamente gravações de reuniões do Google Meet, Microsoft Teams, Zoom e outras plataformas. Gere relatórios inteligentes com resumos, decisões tomadas e próximos passos."
            icon={<Mic className="h-6 w-6" />}
            onClick={() => navigate("/workspace/transcricao-reunioes")}
          />
        </div>
      </div>
    </Layout>
  );
}
