import { Layout } from "@/components/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText, Search, Megaphone, ArrowLeft, Plus, Star, Play, Settings, UserPlus, MessageCircle, Target, Info } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { createAvatar } from '@dicebear/core';
import { personas } from '@dicebear/collection';

export default function SalesAgents() {
  const navigate = useNavigate();

  const agents = [
    {
      id: 1,
      name: "Carlos Augusto",
      role: "Especialista em Cases da Fundação Dom Cabral.",
      description: "Especialista em análise de cases de sucesso FDC.",
      specialties: ["Cases", "Vendas", "Análise"],
      avatarSeed: "alex-thompson",
      isActive: true,
      isFavorite: true,
      onClick: () => navigate("/workspace/cases-agent")
    }
  ];

  return (
    <Layout>
      <div className="space-y-8">
        <div>
          <Button
            variant="ghost"
            onClick={() => navigate("/agentes")}
            className="mb-4"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Voltar
          </Button>
          <div>
                  <h1 className="text-4xl font-bold text-foreground mb-2">Agentes de Vendas</h1>
            <p className="text-lg text-muted-foreground">
              Conecte-se com seus agentes especializados em vendas
            </p>
          </div>
        </div>


                {/* Grid de Agentes */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {agents.map((agent) => {
                    const avatarSvg = createAvatar(personas, {
                      seed: agent.avatarSeed,
                      size: 128,
                      backgroundColor: ["f8f9fa", "e9ecef", "dee2e6"],
                      skinColor: ["fdbcb4", "fd9841", "f8d25c", "d08b5b"],
                      hairColor: ["2c1b18", "724133", "4a312c", "000000"],
                      clothingColor: ["2c3e50", "34495e", "2c1b18", "1a1a1a", "4a5568"],
                      facialHairProbability: 40,
                      // Configurações para personagens neutros/executivos
                      hair: ["buzzcut", "long", "bald"],
                      facialHair: ["beardMustache", "goatee", "soulPatch"],
                    }).toDataUri();
                    
                    return (
                      <Card key={agent.id} className="relative hover:shadow-lg transition-shadow cursor-pointer h-[390px]" onClick={agent.onClick}>

                        <CardHeader className="text-center pb-4">
                          <div className="flex justify-center mb-4">
                            <div className="w-32 h-32 rounded-full overflow-hidden border-2 border-gray-200 shadow-md">
                              <img 
                                src="https://xkidyyedblnbfatwggoc.supabase.co/storage/v1/object/public/pkt-saas-images/agente-vendas-cases.png" 
                                alt="Avatar Alex Thompson" 
                                className="w-36 h-36 rounded-full object-cover object-center shadow-md mx-auto" style={{objectPosition: 'center top'}}
                              />
                            </div>
                          </div>
                          <CardTitle className="text-lg">{agent.name}</CardTitle>
                          <CardDescription className="text-sm">{agent.role}</CardDescription>
                        </CardHeader>

                        <CardContent className="pt-0">
                          

                          {/* Especialidades (tags) */}
                          <div className="flex flex-wrap justify-center gap-1 mb-6">
                            {agent.specialties.map((specialty, index) => (
                              <Badge key={index} variant="outline" className="text-xs px-2 py-1">
                                {specialty}
                              </Badge>
                            ))}
                          </div>

                          {/* Botões */}
                          <div className="space-y-2">
                            <Button 
                              variant="default" 
                              size="sm" 
                              className="w-full"
                              onClick={agent.onClick}
                            >
                              Iniciar Conversa
                            </Button>
                          </div>
                        </CardContent>

                      </Card>
                    );
                  })}
                </div>
      </div>
    </Layout>
  );
}
