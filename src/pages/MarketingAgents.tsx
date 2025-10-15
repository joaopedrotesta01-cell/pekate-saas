import { Layout } from "@/components/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PenTool, Target, TrendingUp, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { createAvatar } from '@dicebear/core';
import { personas } from '@dicebear/collection';

export default function MarketingAgents() {
  const navigate = useNavigate();

  const agents = [];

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
                  <h1 className="text-4xl font-bold text-foreground mb-2">Agentes de Marketing</h1>
          <p className="text-lg text-muted-foreground">
            Conecte-se com seus agentes especializados em marketing
          </p>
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
              hairStyle: ["shortHair", "longHair", "bald"],
              facialHair: ["beardMustache", "goatee", "soulPatch"],
              accessories: ["prescription01", "prescription02"],
              clothing: ["blazer", "sweater", "shirt"],
              clothingGraphic: ["none"]
            }).toDataUri();
            
            return (
              <Card key={agent.id} className="relative hover:shadow-lg transition-shadow cursor-pointer h-[430px]" onClick={agent.onClick}>

                <CardHeader className="text-center pb-4">
                  <div className="flex justify-center mb-4">
                    <div className="w-32 h-32 rounded-full overflow-hidden border-2 border-gray-200 shadow-md">
                      <img 
                        src={avatarSvg} 
                        alt={`${agent.name} avatar`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <CardTitle className="text-lg">{agent.name}</CardTitle>
                  <CardDescription className="text-sm">{agent.role}</CardDescription>
                </CardHeader>

                <CardContent className="pt-0">
                  {/* Descrição do agente */}
                  <p className="text-sm text-muted-foreground text-center mb-4 leading-relaxed">
                    {agent.description}
                  </p>

                  {/* Especialidades (tags) */}
                  <div className="flex flex-wrap justify-center gap-1 mb-6">
                    {agent.specialties.map((specialty, index) => (
                      <Badge key={index} variant="outline" className="text-xs px-2 py-1">
                        {specialty}
                      </Badge>
                    ))}
                  </div>

                  {/* Botão principal */}
                  <Button 
                    variant="default" 
                    size="sm" 
                    className="w-full"
                    onClick={agent.onClick}
                  >
                    Iniciar Conversa
                  </Button>
                </CardContent>

              </Card>
            );
          })}
        </div>
      </div>
    </Layout>
  );
}
