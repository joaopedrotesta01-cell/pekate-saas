import { useState } from "react";
import { Layout } from "@/components/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/StatusBadge";
import { CheckCircle, Edit, XCircle, Download } from "lucide-react";

const executions = [
  {
    id: 1,
    agent: "Cases Agent",
    input: "Nome: João Silva, Empresa: TechCorp",
    output: "Análise completa com perfil, emails e mensagem LinkedIn gerados",
    date: "2025-01-10 14:30",
    status: "completed" as const,
  },
  {
    id: 2,
    agent: "Post Generator",
    input: "Tema: Automação de vendas, Público: Líderes B2B",
    output: "Post otimizado para LinkedIn com CTA personalizado",
    date: "2025-01-10 11:20",
    status: "completed" as const,
  },
  {
    id: 3,
    agent: "Cases Agent",
    input: "Nome: Maria Santos, Empresa: StartupXYZ",
    output: "Processamento em andamento...",
    date: "2025-01-10 09:15",
    status: "running" as const,
  },
  {
    id: 4,
    agent: "Post Generator",
    input: "Tema: Inteligência Artificial",
    output: "Erro: Dados insuficientes",
    date: "2025-01-09 16:45",
    status: "failed" as const,
  },
];

export default function Execucoes() {
  const [selectedExecution, setSelectedExecution] = useState<typeof executions[0] | null>(null);

  return (
    <Layout>
      <div className="space-y-8">
        <div>
          <h1 className="text-4xl font-bold text-foreground mb-2">Execuções</h1>
          <p className="text-lg text-muted-foreground">
            Histórico completo de todas as execuções dos agentes
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Todas as Execuções</CardTitle>
            <CardDescription>Clique em uma linha para ver detalhes completos</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Agente</TableHead>
                  <TableHead>Input</TableHead>
                  <TableHead>Output</TableHead>
                  <TableHead>Data/Hora</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {executions.map((execution) => (
                  <TableRow
                    key={execution.id}
                    className="cursor-pointer hover:bg-accent/50"
                    onClick={() => setSelectedExecution(execution)}
                  >
                    <TableCell className="font-medium">{execution.agent}</TableCell>
                    <TableCell className="max-w-xs truncate">{execution.input}</TableCell>
                    <TableCell className="max-w-xs truncate">{execution.output}</TableCell>
                    <TableCell>{execution.date}</TableCell>
                    <TableCell>
                      <StatusBadge status={execution.status} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Dialog open={!!selectedExecution} onOpenChange={() => setSelectedExecution(null)}>
          <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Detalhes da Execução</DialogTitle>
              <DialogDescription>
                Execução #{selectedExecution?.id} - {selectedExecution?.agent}
              </DialogDescription>
            </DialogHeader>
            {selectedExecution && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold mb-2 text-sm text-muted-foreground">STATUS</h3>
                  <StatusBadge status={selectedExecution.status} />
                </div>
                <div>
                  <h3 className="font-semibold mb-2 text-sm text-muted-foreground">DATA/HORA</h3>
                  <p className="text-sm">{selectedExecution.date}</p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2 text-sm text-muted-foreground">INPUT COMPLETO</h3>
                  <div className="p-4 bg-accent/30 rounded-lg">
                    <p className="text-sm">{selectedExecution.input}</p>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold mb-2 text-sm text-muted-foreground">OUTPUT COMPLETO</h3>
                  <div className="p-4 bg-accent/30 rounded-lg">
                    <p className="text-sm">{selectedExecution.output}</p>
                  </div>
                </div>
                <div className="flex gap-2 pt-4">
                  <Button variant="outline" className="flex-1">
                    <CheckCircle className="mr-2 h-4 w-4" />
                    Aprovar
                  </Button>
                  <Button variant="outline" className="flex-1">
                    <Edit className="mr-2 h-4 w-4" />
                    Editar
                  </Button>
                  <Button variant="outline" className="flex-1">
                    <XCircle className="mr-2 h-4 w-4" />
                    Rejeitar
                  </Button>
                  <Button variant="outline" className="flex-1">
                    <Download className="mr-2 h-4 w-4" />
                    Exportar
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </Layout>
  );
}
