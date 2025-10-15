import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Mic, FileText, Download, Clock, Users, Calendar } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function TranscricaoReunioes() {
  const navigate = useNavigate();
  const [selectedReport, setSelectedReport] = useState<any>(null);

  const handleViewReport = (transcription: any) => {
    setSelectedReport({
      id: transcription.id,
      title: transcription.title,
      date: transcription.date,
      duration: transcription.duration,
      participants: transcription.participants,
      transcription: `Transcrição completa da reunião "${transcription.title}" realizada em ${transcription.date}. Esta é uma transcrição automática gerada pela IA a partir da gravação da reunião. O sistema capturou automaticamente todo o conteúdo da conversa e processou as informações para gerar insights relevantes.`,
      summary: transcription.summary,
      decisions: [
        "Aprovação do orçamento Q1 2024",
        "Definição de novas metas de vendas",
        "Implementação de nova estratégia digital"
      ],
      actionItems: [
        "João Silva: Preparar relatório de vendas até sexta",
        "Maria Santos: Contactar fornecedores para cotação",
        "Carlos Oliveira: Agendar reunião com equipe técnica"
      ],
      insights: [
        "Tempo de fala: 60% gestores, 40% equipe",
        "Principais tópicos: vendas, tecnologia, recursos humanos",
        "Tom da reunião: positivo e colaborativo"
      ]
    });
  };

  const mockTranscriptions = [
    {
      id: 1,
      title: "Reunião de Planejamento Q1 2024",
      date: "2024-01-15",
      duration: "45 min",
      participants: 5,
      status: "Processado",
      platform: "Google Meet",
      summary: "Discussão sobre metas e estratégias para o primeiro trimestre. Definição de objetivos de vendas e aprovação de orçamento.",
      lastSync: "2024-01-15 14:30"
    },
    {
      id: 2,
      title: "Review de Projeto Alpha",
      date: "2024-01-12",
      duration: "32 min",
      participants: 3,
      status: "Processado",
      platform: "Microsoft Teams",
      summary: "Análise do progresso do projeto Alpha e definição de próximos passos. Revisão de cronograma e recursos necessários.",
      lastSync: "2024-01-12 16:45"
    },
    {
      id: 3,
      title: "Stand-up Diário",
      date: "2024-01-11",
      duration: "15 min",
      participants: 8,
      status: "Processado",
      platform: "Zoom",
      summary: "Atualização rápida do status de cada membro da equipe. Identificação de bloqueios e planejamento do dia.",
      lastSync: "2024-01-11 09:15"
    },
    {
      id: 4,
      title: "Apresentação de Resultados",
      date: "2024-01-10",
      duration: "60 min",
      participants: 12,
      status: "Processado",
      platform: "Google Meet",
      summary: "Apresentação dos resultados do mês anterior. Análise de performance e definição de estratégias para o próximo período.",
      lastSync: "2024-01-10 10:00"
    },
    {
      id: 5,
      title: "Reunião de Cliente - Empresa XYZ",
      date: "2024-01-09",
      duration: "28 min",
      participants: 4,
      status: "Processado",
      platform: "Microsoft Teams",
      summary: "Reunião com cliente para discussão de requisitos do projeto. Definição de escopo e cronograma de entrega.",
      lastSync: "2024-01-09 15:30"
    }
  ];

  return (
    <Layout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <Button
            variant="ghost"
            onClick={() => navigate("/ferramentas")}
            className="mb-4"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Voltar para Ferramentas
          </Button>
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary/80">
              <Mic className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Relatórios Automáticos de Reuniões</h1>
              <p className="text-sm text-muted-foreground">IA para transcrição e análise de gravações</p>
            </div>
          </div>
        </div>

        {/* Integration Status */}
        <Card>
          <CardHeader>
            <CardTitle>Status das Integrações</CardTitle>
            <CardDescription>
              Suas plataformas de videoconferência conectadas e funcionando automaticamente
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-3 p-4 border rounded-lg bg-blue-50 border-blue-200 max-w-md">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center shadow-sm">
                <Users className="h-5 w-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">Microsoft Teams</p>
                <p className="text-xs text-blue-600">Conectado</p>
                <p className="text-xs text-muted-foreground">Última sync: 12/01/2024</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Selected Report Detail */}
        {selectedReport && (
          <div className="grid gap-6 md:grid-cols-2">
            {/* Transcription */}
            <Card>
              <CardHeader>
                <CardTitle>Transcrição Completa</CardTitle>
                <CardDescription>Texto transcrito automaticamente pela IA</CardDescription>
              </CardHeader>
              <CardContent>
                <Textarea
                  value={selectedReport.transcription}
                  readOnly
                  className="min-h-[300px] resize-none"
                />
                <div className="flex gap-2 mt-3">
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Baixar Transcrição
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => setSelectedReport(null)}>
                    Fechar
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Report */}
            <Card>
              <CardHeader>
                <CardTitle>Relatório Inteligente</CardTitle>
                <CardDescription>Análise automática da reunião</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-medium mb-2">Resumo</h4>
                  <p className="text-sm text-muted-foreground">{selectedReport.summary}</p>
                </div>
                
                <div>
                  <h4 className="font-medium mb-2">Decisões Tomadas</h4>
                  <ul className="space-y-1">
                    {selectedReport.decisions.map((decision: string, index: number) => (
                      <li key={index} className="text-sm flex items-start gap-2">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                        {decision}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Próximos Passos</h4>
                  <ul className="space-y-1">
                    {selectedReport.actionItems.map((item: string, index: number) => (
                      <li key={index} className="text-sm flex items-start gap-2">
                        <span className="w-1.5 h-1.5 bg-orange-500 rounded-full mt-2 flex-shrink-0"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Insights da IA</h4>
                  <ul className="space-y-1">
                    {selectedReport.insights.map((insight: string, index: number) => (
                      <li key={index} className="text-sm flex items-start gap-2">
                        <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                        {insight}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex gap-2 pt-4">
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Baixar Relatório
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Recent Transcriptions */}
        <Card>
          <CardHeader>
            <CardTitle>Reuniões Processadas</CardTitle>
            <CardDescription>
              Histórico das suas reuniões capturadas e processadas pela IA
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockTranscriptions.map((transcription) => (
                <div key={transcription.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <FileText className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium">{transcription.title}</h4>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {transcription.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {transcription.duration}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="h-3 w-3" />
                          {transcription.participants} participantes
                        </span>
                        <Badge variant="outline" className="text-xs">
                          {transcription.platform}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        {transcription.summary}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Última sincronização: {transcription.lastSync}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={transcription.status === "Processado" ? "default" : "secondary"}>
                      {transcription.status}
                    </Badge>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleViewReport(transcription)}
                    >
                      Ver Relatório
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
