import { Layout } from "@/components/Layout";
import { AgentCard } from "@/components/AgentCard";
import { TrendingUp, Users, Settings, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function Agentes() {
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
          <h1 className="text-4xl font-bold text-foreground mb-2">Agentes Especializados</h1>
          <p className="text-lg text-muted-foreground">
            Escolha a categoria de agentes que deseja utilizar.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <AgentCard
                title="Agentes de Vendas"
                description="Agentes especializados em vendas, prospecção e geração de leads com Inteligência Artificial."
                icon={<TrendingUp className="h-6 w-6" />}
                onClick={() => navigate("/agentes/sales")}
              />
              <AgentCard
                title="Agentes de Operação"
                description="Agentes especializados em operações, automação de processos e otimização de workflows."
                icon={<Settings className="h-6 w-6" />}
                onClick={() => navigate("/operation-agents")}
              />
              <AgentCard
                title="Agentes de Marketing"
                description="Agentes para criação de conteúdo e estratégias de marketing com Inteligência Artificial."
                icon={<Users className="h-6 w-6" />}
                onClick={() => navigate("/agentes/marketing")}
              />
        </div>
      </div>
    </Layout>
  );
}
