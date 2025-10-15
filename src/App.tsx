import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Agentes from "./pages/Agentes";
import SalesAgents from "./pages/SalesAgents";
import MarketingAgents from "./pages/MarketingAgents";
import OperationAgents from "./pages/OperationAgents";
import CasesAgent from "./pages/CasesAgent";
import PostGenerator from "./pages/PostGenerator";
import Execucoes from "./pages/Execucoes";
import Ferramentas from "./pages/Ferramentas";
import BancoCases from "./pages/BancoCases";
import CaseDetalhes from "./pages/CaseDetalhes";
import TranscricaoReunioes from "./pages/TranscricaoReunioes";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Dashboard />} />
          <Route path="/agentes" element={<Agentes />} />
          <Route path="/agentes/sales" element={<SalesAgents />} />
          <Route path="/agentes/marketing" element={<MarketingAgents />} />
          <Route path="/agentes/operations" element={<OperationAgents />} />
          <Route path="/operation-agents" element={<OperationAgents />} />
          <Route path="/workspace/cases-agent" element={<CasesAgent />} />
          <Route path="/workspace/post-generator" element={<PostGenerator />} />
          <Route path="/execucoes" element={<Execucoes />} />
          <Route path="/ferramentas" element={<Ferramentas />} />
          <Route path="/workspace/banco-cases" element={<BancoCases />} />
          <Route path="/workspace/case-detalhes/:id" element={<CaseDetalhes />} />
          <Route path="/workspace/transcricao-reunioes" element={<TranscricaoReunioes />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
