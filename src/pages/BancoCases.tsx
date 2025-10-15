import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, Search, Filter, Building2, TrendingUp, Users, ArrowRight, Plus, ChevronDown, Brain, Loader2, Target, Wrench, BarChart3, BookOpen, Calendar, MapPin, Star, Package, ChevronLeft, ChevronRight, FileText, File, Video, Mic, X } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { getCases, createCase, deleteCase } from "@/services/casesService";
import type { Case } from "@/types/case";
import styled from "styled-components";
import { supabase } from "@/lib/supabase";

type RedatorCampos = {
  resultado_principal: string;
  duracao: string;
  produto: string;
  setor: string;
  sobre_o_case: string;
  desafio: string;
  solucao_implementada: string;
  resultados_alcancados: string;
  resumo_do_case: string;
  ano: string;
  localizacao: string;
  empresa: string;
  tamanho_funcionarios: string;
  tamanho_faturamento: string;
  titulo?: string;
};

const Loader = () => (
  <StyledWrapper>
    <div className="loadingspinner">
      <div id="square1" />
      <div id="square2" />
      <div id="square3" />
      <div id="square4" />
      <div id="square5" />
    </div>
  </StyledWrapper>
);

const StyledWrapper = styled.div`
  .loadingspinner {
    --square: 26px;
    --offset: 30px;
    --duration: 2.4s;
    --delay: 0.2s;
    --timing-function: ease-in-out;
    --in-duration: 0.4s;
    --in-delay: 0.1s;
    --in-timing-function: ease-out;
    width: calc( 3 * var(--offset) + var(--square));
    height: calc( 2 * var(--offset) + var(--square));
    padding: 0px;
    margin-left: auto;
    margin-right: auto;
    margin-top: 10px;
    margin-bottom: 30px;
    position: relative;
  }
  .loadingspinner div {
    display: inline-block;
    background: darkorange;
    border: none;
    border-radius: 2px;
    width: var(--square);
    height: var(--square);
    position: absolute;
    padding: 0px;
    margin: 0px;
    font-size: 6pt;
    color: black;
  }
  .loadingspinner #square1 { left: calc( 0 * var(--offset) ); top: calc( 0 * var(--offset) );
    animation: square1 var(--duration) var(--delay) var(--timing-function) infinite,squarefadein var(--in-duration) calc(1 * var(--in-delay)) var(--in-timing-function) both; }
  .loadingspinner #square2 { left: calc( 0 * var(--offset) ); top: calc( 1 * var(--offset) );
    animation: square2 var(--duration) var(--delay) var(--timing-function) infinite,squarefadein var(--in-duration) calc(1 * var(--in-delay)) var(--in-timing-function) both; }
  .loadingspinner #square3 { left: calc( 1 * var(--offset) ); top: calc( 1 * var(--offset) );
    animation: square3 var(--duration) var(--delay) var(--timing-function) infinite,squarefadein var(--in-duration) calc(2 * var(--in-delay)) var(--in-timing-function) both; }
  .loadingspinner #square4 { left: calc( 2 * var(--offset) ); top: calc( 1 * var(--offset) );
    animation: square4 var(--duration) var(--delay) var(--timing-function) infinite,squarefadein var(--in-duration) calc(3 * var(--in-delay)) var(--in-timing-function) both; }
  .loadingspinner #square5 { left: calc( 3 * var(--offset) ); top: calc( 1 * var(--offset) );
    animation: square5 var(--duration) var(--delay) var(--timing-function) infinite,squarefadein var(--in-duration) calc(4 * var(--in-delay)) var(--in-timing-function) both; }
  @keyframes square1 {
    0% { left: calc( 0 * var(--offset) ); top: calc( 0 * var(--offset) ); }
    8.333% { left: calc( 0 * var(--offset) ); top: calc( 1 * var(--offset) ); }
    100% { left: calc( 0 * var(--offset) ); top: calc( 1 * var(--offset) ); }
  }
  @keyframes square2 {
    0% { left: calc( 0 * var(--offset) ); top: calc( 1 * var(--offset) ); }
    8.333% { left: calc( 0 * var(--offset) ); top: calc( 2 * var(--offset) ); }
    16.67% { left: calc( 1 * var(--offset) ); top: calc( 2 * var(--offset) ); }
    25.00% { left: calc( 1 * var(--offset) ); top: calc( 1 * var(--offset) ); }
    83.33% { left: calc( 1 * var(--offset) ); top: calc( 1 * var(--offset) ); }
    91.67% { left: calc( 1 * var(--offset) ); top: calc( 0 * var(--offset) ); }
    100% { left: calc( 0 * var(--offset) ); top: calc( 0 * var(--offset) ); }
  }
  @keyframes square3 {
    0%,100% { left: calc( 1 * var(--offset) ); top: calc( 1 * var(--offset) ); }
    16.67% { left: calc( 1 * var(--offset) ); top: calc( 1 * var(--offset) ); }
    25.00% { left: calc( 1 * var(--offset) ); top: calc( 0 * var(--offset) ); }
    33.33% { left: calc( 2 * var(--offset) ); top: calc( 0 * var(--offset) ); }
    41.67% { left: calc( 2 * var(--offset) ); top: calc( 1 * var(--offset) ); }
    66.67% { left: calc( 2 * var(--offset) ); top: calc( 1 * var(--offset) ); }
    75.00% { left: calc( 2 * var(--offset) ); top: calc( 2 * var(--offset) ); }
    83.33% { left: calc( 1 * var(--offset) ); top: calc( 2 * var(--offset) ); }
    91.67% { left: calc( 1 * var(--offset) ); top: calc( 1 * var(--offset) ); }
  }
  @keyframes square4 {
    0% { left: calc( 2 * var(--offset) ); top: calc( 1 * var(--offset) ); }
    33.33% { left: calc( 2 * var(--offset) ); top: calc( 1 * var(--offset) ); }
    41.67% { left: calc( 2 * var(--offset) ); top: calc( 2 * var(--offset) ); }
    50.00% { left: calc( 3 * var(--offset) ); top: calc( 2 * var(--offset) ); }
    58.33% { left: calc( 3 * var(--offset) ); top: calc( 1 * var(--offset) ); }
    100% { left: calc( 3 * var(--offset) ); top: calc( 1 * var(--offset) ); }
  }
  @keyframes square5 {
    0% { left: calc( 3 * var(--offset) ); top: calc( 1 * var(--offset) ); }
    50.00% { left: calc( 3 * var(--offset) ); top: calc( 1 * var(--offset) ); }
    58.33% { left: calc( 3 * var(--offset) ); top: calc( 0 * var(--offset) ); }
    66.67% { left: calc( 2 * var(--offset) ); top: calc( 0 * var(--offset) ); }
    75.00% { left: calc( 2 * var(--offset) ); top: calc( 1 * var(--offset) ); }
    100% { left: calc( 2 * var(--offset) ); top: calc( 1 * var(--offset) ); }
  }
  @keyframes squarefadein {
    0% { transform: scale(0.75); opacity: 0.0; }
    100% { transform: scale(1.0); opacity: 1.0; }
  }
`;

export default function BancoCases() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [selectedSector, setSelectedSector] = useState("Setor");
  const [selectedSegment, setSelectedSegment] = useState("Resultado");
  const [selectedProduct, setSelectedProduct] = useState("Produtos");
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [currentStep, setCurrentStep] = useState(1);
  
  // Estados para dados do Supabase
  const [allCases, setAllCases] = useState<Case[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Estados para modal de IA
  const [isAIModalOpen, setIsAIModalOpen] = useState(false);
  const [aiInputContent, setAiInputContent] = useState("");
  const [aiGeneratedContent, setAiGeneratedContent] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiFormData, setAiFormData] = useState({
    title: "",
    company: "",
    sector: "",
    product: "",
    description: "",
    challenge: "",
    solution: "",
    main_result: "",
    tags: [] as string[],
    company_size: "",
    company_revenue: ""
  });
  const [formData, setFormData] = useState({
    title: "",
    company: "",
    company_size: "",
    company_revenue: "",
    product: "",
    sector: "",
    description: "",
    challenge: "",
    solution: "",
    summary: "",
    main_result: "",
    duration: "",
    team_size: "",
    location: "",
    year: "",
    contact_name: "",
    contact_email: "",
    tags: "",
    results: ""
  });

  const [iaRedatorPreview, setIaRedatorPreview] = useState<null | RedatorCampos>(null);
  const [iaPreviewLoading, setIaPreviewLoading] = useState(false);
  const [iaPreviewPage, setIaPreviewPage] = useState(1);
  const [iaEditField, setIaEditField] = useState<string | null>(null);
  const [iaEditValue, setIaEditValue] = useState<string>("");
  const [deleteConfirmId, setDeleteConfirmId] = useState<string|null>(null);
  function handleSaveIaEdit(field: keyof RedatorCampos, value: string) {
    if (!iaRedatorPreview) return;
    setIaRedatorPreview(prev => prev ? { ...prev, [field]: value } : prev);
    setIaEditField(null);
    setIaEditValue("");
  }

  const previewTabs = [
    { label: 'Empresa', page: 1 },
    { label: 'Destaque', page: 2 },
    { label: 'Projeto', page: 3 },
    { label: 'Resumo', page: 4 }
  ];

  const [aiInputType, setAiInputType] = useState<'text' | 'file' | 'video' | 'audio'>('text');
  const [aiInputFile, setAiInputFile] = useState<File | null>(null);

  // Estados
  const [confirmCloseModalType, setConfirmCloseModalType] = useState<'none' | 'standard' | 'ai'>('none');
  // Detecta se form padrão está sujo
  const isStandardDirty = () => {
    // Verifica campos básicos e arrays
    return !!(
      Object.values(formData).some(v => typeof v === 'string' ? v.trim() !== '' : false) ||
      selectedTags.length > 0 || selectedProducts.length > 0 || currentStep > 1
    );
  };
  // Detecta se IA está sujo
  const isAIDirty = () => {
    return !!(
      aiInputContent.trim() !== '' ||
      aiInputFile !== null ||
      !!iaRedatorPreview ||
      Object.values(aiFormData).some(v => typeof v === 'string' ? v.trim() !== '' : false) ||
      isGenerating
    );
  };
  // Wrapper onOpenChange para modal padrão
  const handleStandardOpenChange = (open: boolean) => {
    if (!open) {
      if (isStandardDirty()) setConfirmCloseModalType('standard');
      else setIsModalOpen(false);
    } else {
      setIsModalOpen(true);
    }
  };
  // Wrapper onOpenChange para modal IA
  const handleAIModalOpenChange = (open: boolean) => {
    if (!open) {
      if (isAIDirty()) setConfirmCloseModalType('ai');
      else setIsAIModalOpen(false);
    } else {
      setIsAIModalOpen(true);
    }
  };
  // Ao confirmar saída - reset e fecha
  function handleConfirmClose() {
    if (confirmCloseModalType === 'standard') {
      setFormData({
        title: "",
        company: "",
        company_size: "",
        company_revenue: "",
        product: "",
        sector: "",
        description: "",
        challenge: "",
        solution: "",
        summary: "",
        main_result: "",
        duration: "",
        team_size: "",
        location: "",
        year: "",
        contact_name: "",
        contact_email: "",
        tags: "",
        results: ""
      });
      setSelectedTags([]);
      setSelectedProducts([]);
      setCurrentStep(1);
      setIsModalOpen(false);
    }
    if (confirmCloseModalType === 'ai') {
      setIaRedatorPreview(null);
      setAiInputContent("");
      setAiInputFile(null);
      setIsGenerating(false);
      setIaPreviewLoading(false);
      setAiFormData({
        title: "",
        company: "",
        sector: "",
        product: "",
        description: "",
        challenge: "",
        solution: "",
        main_result: "",
        tags: [],
        company_size: "",
        company_revenue: ""
      });
      setIsAIModalOpen(false);
      setIaPreviewPage(1);
    }
    setConfirmCloseModalType('none');
  }
  // Modal de confirmação universal
  function ConfirmCloseModal() {
    return (
      <Dialog open={confirmCloseModalType !== 'none'} onOpenChange={open => open ? null : setConfirmCloseModalType('none')}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Deseja sair?</DialogTitle>
            <DialogDescription>A criação será descartada.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirmCloseModalType('none')}>Cancelar</Button>
            <Button variant="destructive" onClick={handleConfirmClose}>Descartar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
  }

  // Buscar cases do Supabase ao carregar a página
  useEffect(() => {
    async function fetchCases() {
      try {
        setLoading(true);
        setError(null);
        const cases = await getCases();
        setAllCases(cases);
      } catch (err) {
        setError('Erro ao carregar cases. Tente novamente.');
        console.error('Erro ao buscar cases:', err);
      } finally {
        setLoading(false);
      }
    }
    
    fetchCases();
  }, []);

  // Detectar parâmetro ai=true na URL e abrir modal automaticamente
  useEffect(() => {
    const aiParam = searchParams.get('ai');
    if (aiParam === 'true') {
      setIsAIModalOpen(true);
      // Limpar o parâmetro da URL para evitar reabertura
      const newSearchParams = new URLSearchParams(searchParams);
      newSearchParams.delete('ai');
      const newUrl = `${window.location.pathname}${newSearchParams.toString() ? '?' + newSearchParams.toString() : ''}`;
      window.history.replaceState({}, '', newUrl);
    }
  }, [searchParams]);

  const [dynamicSectors, setDynamicSectors] = useState<string[]>([]);
  const [dynamicProducts, setDynamicProducts] = useState<string[]>([]);

  useEffect(() => {
    async function fetchSectorsAndProducts() {
      // Setores
      try {
        const { data: setData, error: setError } = await supabase
          .from('saas-pkt-setores')
          .select('Setores')
          .order('Setores', { ascending: true });
        if (setError || !setData) {
          setDynamicSectors(["Setor"]);
        } else {
          const names = setData.map((row: { Setores: string }) => row.Setores).filter(Boolean);
          setDynamicSectors(["Setor", ...names]);
        }
      } catch {
        setDynamicSectors(["Setor"]);
      }
      // Produtos
      try {
        const { data: prodData, error: prodError } = await supabase
          .from('saas-pkt-produtos')
          .select('Produtos')
          .order('Produtos', { ascending: true });
        if (prodError || !prodData) {
          setDynamicProducts(["Produtos"]);
        } else {
          const pnames = prodData.map((row: { Produtos: string }) => row.Produtos).filter(Boolean);
          setDynamicProducts(["Produtos", ...pnames]);
        }
      } catch {
        setDynamicProducts(["Produtos"]);
      }
    }
    fetchSectorsAndProducts();
  }, []);

  // Filtros aplicados
  const filteredCases = allCases.filter(caseItem => {
    const matchesSector = selectedSector === "Todos" || selectedSector === "Setor" || caseItem.sector === selectedSector;
    const matchesSegment = selectedSegment === "Todos" || selectedSegment === "Resultado" || (caseItem.tags && caseItem.tags.includes(selectedSegment));
    const matchesProduct = selectedProduct === "Produtos" || caseItem.product === selectedProduct;
    const matchesSearch = searchTerm === "" || 
      caseItem.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      caseItem.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      caseItem.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesSector && matchesSegment && matchesProduct && matchesSearch;
  });

  const sectors = ["Setor", "Varejo", "Industrial", "Tecnologia", "Serviços", "Educação", "Financeiro", "Logística"];
  
  const availableTags = [
    // Crescimento
    "Crescimento Vendas", "Expansão Mercado", "Novos Clientes", "Crescimento Receita",
    
    // Eficiência Financeira  
    "Redução Custos", "Otimização Orçamento", "ROI Positivo", "Economia Tempo",
    
    // Performance Operacional
    "Maior Produtividade", "Processos Otimizados", "Automação Sucesso", "Qualidade Melhorada",
    
    // Satisfação/Retenção
    "Satisfação Cliente", "Retenção Cliente", "Engajamento Equipe", "Experiência Usuário",
    
    // Inovação/Transformação
    "Transformação Digital", "Inovação Produto", "Cultura Inovação", "Agilidade Organizacional",
    
    // Métricas Específicas
    "Eficiência 50%+", "Tempo Reduzido", "Erros Eliminados", "Capacidade Aumentada",
    
    // Resultados Gerais
    "Sucesso Projeto", "Meta Alcançada"
  ];

  const segments = ["Resultado", ...availableTags];
  
  // Produtos reais da empresa
  const realProducts = ["PAEX", "FDC Signature", "Programas In Company", "Consultoria Pekatê", "Personalizado"];
  
  // Extrair produtos únicos dos cases (para filtro)
  const products = ["Produtos", ...Array.from(new Set(allCases.map(caseItem => caseItem.product)))];

  const steps = [
    { 
      id: 1, 
      title: "Informações Básicas", 
      description: "Dados essenciais do case",
      fields: ["title", "company", "company_size", "company_revenue", "product", "sector", "year", "location"]
    },
    { 
      id: 2, 
      title: "Descrição do Projeto", 
      description: "Contexto e narrativa",
      fields: ["description", "challenge", "solution", "summary"]
    },
    { 
      id: 3, 
      title: "Resultados e Métricas", 
      description: "Outcomes alcançados",
      fields: ["main_result", "results", "tags"]
    },
    { 
      id: 4, 
      title: "Detalhes Operacionais", 
      description: "Execução e contatos",
      fields: ["duration", "team_size", "contact_name", "contact_email"]
    }
  ];

  // Calcular o setor com mais cases
  const sectorCounts = allCases.reduce((acc, caseItem) => {
    acc[caseItem.sector] = (acc[caseItem.sector] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const topSector = Object.entries(sectorCounts).reduce((max, [sector, count]) => {
    return count > max.count ? { sector, count } : max;
  }, { sector: "N/A", count: 0 });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleTagToggle = (tag: string) => {
    setSelectedTags(prev => {
      if (prev.includes(tag)) {
        return prev.filter(t => t !== tag);
      } else {
        return [...prev, tag];
      }
    });
  };

  const handleTagRemove = (tagToRemove: string) => {
    setSelectedTags(prev => prev.filter(tag => tag !== tagToRemove));
  };

  const handleProductToggle = (product: string) => {
    setSelectedProducts(prev => {
      if (prev.includes(product)) {
        return prev.filter(p => p !== product);
      } else {
        return [...prev, product];
      }
    });
  };

  const handleProductRemove = (productToRemove: string) => {
    setSelectedProducts(prev => prev.filter(product => product !== productToRemove));
  };

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const goToStep = (stepId: number) => {
    setCurrentStep(stepId);
  };

  const getStepProgress = () => {
    return (currentStep / steps.length) * 100;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
    // Preparar dados com tags selecionadas
    const caseData = {
        title: formData.title,
        company: formData.company,
        company_size: formData.company_size || null,
        company_revenue: formData.company_revenue || null,
        product: formData.product,
        sector: formData.sector,
        segment: null,
        description: formData.description,
        challenge: formData.challenge || null,
        solution: formData.solution || null,
        summary: formData.summary || null,
        main_result: formData.main_result,
        results: formData.results || null,
        tags: selectedTags.length > 0 ? selectedTags : null,
        duration: formData.duration || null,
        team_size: formData.team_size || null,
        location: formData.location || null,
        year: formData.year || null,
        contact_name: formData.contact_name || null,
        contact_email: formData.contact_email || null
      };
      
      // Salvar no Supabase
      const newCase = await createCase(caseData);
      
      // Adicionar o novo case à lista
      setAllCases([newCase, ...allCases]);
      
    alert("Case registrado com sucesso!");
    setIsModalOpen(false);
    
    // Limpar formulário
    setFormData({
      title: "",
      company: "",
      company_size: "",
      company_revenue: "",
      product: "",
      sector: "",
      description: "",
      challenge: "",
      solution: "",
      summary: "",
      main_result: "",
      duration: "",
      team_size: "",
      location: "",
      year: "",
      contact_name: "",
      contact_email: "",
      tags: "",
      results: ""
    });
    setSelectedTags([]);
    setSelectedProducts([]);
    setCurrentStep(1);
    } catch (error) {
      console.error('Erro ao salvar case:', error);
      alert('Erro ao salvar case. Tente novamente.');
    }
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    setFormData({
      title: "",
      company: "",
      company_size: "",
      company_revenue: "",
      product: "",
      sector: "",
      description: "",
      challenge: "",
      solution: "",
      summary: "",
      main_result: "",
      duration: "",
      team_size: "",
      location: "",
      year: "",
      contact_name: "",
      contact_email: "",
      tags: "",
      results: ""
    });
    setSelectedTags([]);
    setSelectedProducts([]);
    setCurrentStep(1);
  };

  // Funções para modal de IA
  const generateCaseWithAI = async () => {
    setIsGenerating(true);
    
    // Simulação de geração com IA (2-3 segundos)
    await new Promise(resolve => setTimeout(resolve, 2500));
    
    // Dados simulados gerados pela IA
    const mockGeneratedData = {
      title: "Transformação Digital com IA",
      company: "TechCorp Solutions",
      sector: "Tecnologia",
      product: "PAEX",
      description: "Implementação de soluções de inteligência artificial para automatizar processos e melhorar a eficiência operacional.",
      challenge: "Processos manuais lentos e propensos a erros, dificultando o crescimento da empresa.",
      solution: "Desenvolvimento de sistema de IA integrado com automação de workflows e análise preditiva.",
      main_result: "Aumento de 85% na eficiência operacional",
      tags: ["Automação Sucesso", "IA/Inteligência Artificial", "Eficiência 50%+"],
      company_size: "150 funcionários",
      company_revenue: "R$ 25M - R$ 50M"
    };
    
    setAiFormData(mockGeneratedData);
    setAiGeneratedContent(true);
    setIsGenerating(false);
  };

  const handleAICancel = () => {
    setIsAIModalOpen(false);
    resetAIForm();
  };

  const saveGeneratedCase = async () => {
    if (!iaRedatorPreview) {
      alert("Nenhum conteúdo gerado por IA para salvar.");
      return;
    }
    try {
      // Mapear fields de RedatorCampos para CaseFormData
      const caseData = {
        title: iaRedatorPreview.titulo?.trim() || iaRedatorPreview.empresa?.trim() || "(Sem título)",
        company: iaRedatorPreview.empresa?.trim() || "(Sem empresa)",
        company_size: iaRedatorPreview.tamanho_funcionarios?.trim() || null,
        company_revenue: iaRedatorPreview.tamanho_faturamento?.trim() || null,
        product: iaRedatorPreview.produto?.trim() || "",
        sector: iaRedatorPreview.setor?.trim() || "",
        segment: null,
        description: iaRedatorPreview.sobre_o_case?.trim() || iaRedatorPreview.resumo_do_case?.trim() || "",
        challenge: iaRedatorPreview.desafio?.trim() || "",
        solution: iaRedatorPreview.solucao_implementada?.trim() || "",
        summary: iaRedatorPreview.resumo_do_case?.trim() || "",
        main_result: iaRedatorPreview.resultado_principal?.trim() || iaRedatorPreview.resultados_alcancados?.trim() || "",
        results: iaRedatorPreview.resultados_alcancados?.trim() || "",
        tags: null, // Se quiser permitir IA sugerir tags, pode parsear de algum campo
        duration: iaRedatorPreview.duracao?.trim() || null,
        team_size: null,
        location: iaRedatorPreview.localizacao?.trim() || null,
        year: iaRedatorPreview.ano?.trim() || null,
        contact_name: null,
        contact_email: null,
      };
      // Salvar no Supabase
      const newCase = await createCase(caseData);
      setAllCases([newCase, ...allCases]);
    setIsAIModalOpen(false);
      setIaRedatorPreview(null);
      resetAIForm?.();
    alert("Case gerado com IA salvo com sucesso!");
    } catch (error) {
      console.error('Erro ao salvar case:', error);
      alert('Erro ao salvar case. Tente novamente.');
    }
  };

  const resetAIForm = () => {
    setAiInputContent("");
    setIaRedatorPreview(null);
    setIaPreviewLoading(false);
    setIsGenerating(false);
    setAiInputFile(null);
    setAiFormData({
      title: "",
      company: "",
      sector: "",
      product: "",
      description: "",
      challenge: "",
      solution: "",
      main_result: "",
      tags: [],
      company_size: "",
      company_revenue: ""
    });
    setIaPreviewPage(1);
  };

  const handleAIInputChange = (field: string, value: string) => {
    setAiFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const WEBHOOK_URL = "https://webhook.pekatebrasil.online/webhook/case-com-ia";

  async function sendAIInputToWebhook() {
    setIaPreviewLoading(true);
    setIaRedatorPreview(null);
    try {
      const res = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ conteudo: aiInputContent }),
      });
      const resposta = await res.json();
      const redator = resposta[0]?.case_master?.redator;
      if (redator) {
        setIaRedatorPreview(redator);
      } else {
        setIaRedatorPreview(null);
        alert('Nenhum conteúdo retornado pelo fluxo IA');
      }
    } catch (err) {
      setIaRedatorPreview(null);
      alert('Erro ao enviar conteúdo');
    } finally {
      setIaPreviewLoading(false);
    }
  }

  async function handleDeleteCase(id: string) {
    try {
      await deleteCase(id);
      setAllCases(cases => cases.filter(c => c.id !== id));
      setDeleteConfirmId(null);
    } catch (err) {
      alert('Erro ao excluir case');
      setDeleteConfirmId(null);
    }
  }

  useEffect(() => {
    // Abre o dropdown de edição de setor automaticamente ao exibir preview IA na página 1
    if (iaRedatorPreview && iaPreviewPage === 1 && iaEditField !== 'setor') {
      setIaEditField('setor');
      setIaEditValue(iaRedatorPreview.setor || '');
    }
  }, [iaRedatorPreview, iaPreviewPage]);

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
            Voltar
          </Button>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary/80">
                <Building2 className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-foreground">Banco de Cases</h1>
                <p className="text-sm text-muted-foreground">Cases de sucesso da Fundação Dom Cabral.</p>
              </div>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700">
                  + Registrar Case
                  <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setIsModalOpen(true)}>
                  <Plus className="mr-2 h-4 w-4" />
                  Registro Padrão
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setIsAIModalOpen(true)}>
                  <Brain className="mr-2 h-4 w-4" />
                  Registro com Inteligência Artificial
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Estatísticas */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total de Cases</CardTitle>
              <Building2 className="h-4 w-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{allCases.length}</div>
              <p className="text-xs text-muted-foreground">
                Cases disponíveis no banco
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Setores Ativos</CardTitle>
              <TrendingUp className="h-4 w-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{new Set(allCases.map(c => c.sector)).size}</div>
              <p className="text-xs text-muted-foreground">
                Diversos segmentos cobertos
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Setor com mais Cases</CardTitle>
              <Building2 className="h-4 w-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{topSector.sector}</div>
              <p className="text-xs text-muted-foreground">
                {topSector.count} cases registrados
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Lista de Cases */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-semibold">Cases Disponíveis</h2>
            <Badge variant="outline">
              {filteredCases.length} de {allCases.length} cases
            </Badge>
          </div>

          {/* Filtros e Busca */}
          <div className="flex flex-col gap-4 md:flex-row md:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Buscar cases por título, empresa ou descrição..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex gap-2">
              <Select value={selectedSector} onValueChange={setSelectedSector}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Setores" />
                </SelectTrigger>
                <SelectContent>
                  {dynamicSectors.map(sector => (
                    <SelectItem key={sector} value={sector}>
                      {sector}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={selectedSegment} onValueChange={setSelectedSegment}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Resultado" />
                </SelectTrigger>
                <SelectContent>
                  {segments.map((segment) => (
                    <SelectItem key={segment} value={segment}>
                      {segment}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={selectedProduct} onValueChange={setSelectedProduct}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Produtos" />
                </SelectTrigger>
                <SelectContent>
                  {dynamicProducts.map(product => (
                    <SelectItem key={product} value={product}>
                      {product}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-orange-500" />
              <span className="ml-3 text-muted-foreground">Carregando cases...</span>
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="text-center py-8">
              <p className="text-red-500">{error}</p>
              <Button 
                onClick={() => window.location.reload()} 
                className="mt-4"
                variant="outline"
              >
                Tentar Novamente
              </Button>
            </div>
          )}

          {/* Cases Grid */}
          {!loading && !error && (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredCases.map((caseItem) => (
              <Card key={caseItem.id} className="hover:shadow-md transition-shadow relative group cursor-pointer" onClick={() => navigate(`/workspace/case-detalhes/${caseItem.id}`)}>
                {/* Botão de exclusão */}
                <button type="button"
                  onClick={e => { e.stopPropagation(); setDeleteConfirmId(caseItem.id); }}
                  className="absolute top-3 right-4 z-10 p-1 bg-white bg-opacity-70 rounded-full hover:bg-red-100"
                  aria-label="Remover case"
                >
                  <X className="h-4 w-4 text-gray-400 hover:text-red-500" />
                </button>
                {/* Modal de confirmação de exclusão */}
                {deleteConfirmId === caseItem.id && (
                  <Dialog open={true} onOpenChange={open => { if (!open) setDeleteConfirmId(null); }}>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Confirmar exclusão</DialogTitle>
                        <DialogDescription>Tem certeza que deseja excluir este case? Esta ação não pode ser desfeita.</DialogDescription>
                      </DialogHeader>
                      <DialogFooter>
                        <Button variant="outline" onClick={() => setDeleteConfirmId(null)}>Cancelar</Button>
                        <Button variant="destructive" onClick={() => handleDeleteCase(caseItem.id)}>Excluir</Button> 
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                )}
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{caseItem.title}</CardTitle>
                      <CardDescription className="mt-1 flex items-center gap-2">
                        <Building2 className="h-4 w-4 text-orange-400 mr-1 inline" />
                        {caseItem.company}
                        {/* Tag/badge de Setor */}
                        {caseItem.sector && (
                          <Badge className="ml-2 bg-orange-50 text-orange-700 border-orange-200 font-semibold px-2 py-0.5 text-xs rounded">{caseItem.sector}</Badge>
                        )}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">
                    {caseItem.summary}
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-orange-800" />
                      <span className="text-sm font-medium text-orange-600">
                        {caseItem.main_result}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {caseItem.tags && caseItem.tags.map((tag, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
                {/* Ícone de seta no canto inferior direito */}
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowRight className="h-5 w-5 text-orange-500" />
                </div>
              </Card>
            ))}
          {filteredCases.length === 0 && (
              <div className="text-center py-8 col-span-full">
              <p className="text-muted-foreground">Nenhum case encontrado com os filtros aplicados.</p>
              </div>
            )}
            </div>
          )}
        </div>
      </div>

      {/* Modal de Registro de Case */}
      <Dialog open={isModalOpen} onOpenChange={handleStandardOpenChange}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Building2 className="h-5 w-5 text-orange-500" />
              Registro Manual de Case
            </DialogTitle>
            <DialogDescription>
              Preencha o formulário abaixo para cadastrar um novo case manualmente.
            </DialogDescription>
          </DialogHeader>
          
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Etapa 1: Informações Básicas */}
            <div className="space-y-4">
              <div className="flex justify-between items-center gap-3 mb-2">
                <h3 className="text-lg font-semibold text-orange-600">1. Informações Básicas</h3>
                <Button
                  type="button"
                  onClick={() => {
                    setIsModalOpen(false);
                    setIsAIModalOpen(true);
                  }}
                  className="h-7 px-2 min-w-fit ml-auto bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow hover:from-orange-600 hover:to-orange-700 text-xs rounded-full font-semibold"
                >
                  Criar com IA ⚡️
                </Button>
              </div>
              <p className="text-sm text-muted-foreground">Dados essenciais do case</p>
              
              <div className="space-y-4 pl-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="title">Título do Case *</Label>
                    <Input
                      id="title"
                      value={formData.title}
                      onChange={(e) => handleInputChange("title", e.target.value)}
                      placeholder="Ex: Transformação Digital em Varejo"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="company">Empresa *</Label>
                    <Input
                      id="company"
                      value={formData.company}
                      onChange={(e) => handleInputChange("company", e.target.value)}
                      placeholder="Ex: Empresa ABC Ltda"
                      required
                    />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="company_size">Tamanho (Funcionários)</Label>
                    <Input
                      id="company_size"
                      value={formData.company_size}
                      onChange={(e) => handleInputChange("company_size", e.target.value)}
                      placeholder="Ex: 50 funcionários"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="company_revenue">Tamanho (Faturamento)</Label>
                    <Input
                      id="company_revenue"
                      value={formData.company_revenue}
                      onChange={(e) => handleInputChange("company_revenue", e.target.value)}
                      placeholder="Ex: R$ 10M - R$ 50M"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Produto(s) *</Label>
                  <p className="text-xs text-muted-foreground">
                    Selecione um ou mais produtos utilizados neste case
                  </p>
                  
                  {/* Produtos Selecionados */}
                  {selectedProducts.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-3">
                      {selectedProducts.map((product) => (
                        <Badge 
                          key={product} 
                          variant="secondary" 
                          className="cursor-pointer hover:bg-secondary/80"
                          onClick={() => handleProductRemove(product)}
                        >
                          {product} ×
                        </Badge>
                      ))}
                    </div>
                  )}
                  
                  {/* Menu de Produtos */}
                  <div className="border rounded-md p-4">
                    <div className="flex flex-wrap gap-2">
                      {realProducts.map((product) => (
                        <Button
                          key={product}
                          type="button"
                          variant={selectedProducts.includes(product) ? "default" : "outline"}
                          size="sm"
                          onClick={() => handleProductToggle(product)}
                          className={
                            selectedProducts.includes(product)
                              ? "bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white border-orange-500"
                              : "hover:bg-orange-100 hover:border-orange-300 hover:text-orange-800"
                          }
                        >
                          {product}
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  <div className="space-y-2">
                    <Label htmlFor="sector">Setor *</Label>
                    <Select value={formData.sector} onValueChange={(value) => handleInputChange("sector", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione o setor" />
                      </SelectTrigger>
                      <SelectContent>
                        {dynamicSectors.filter(s => s !== "Todos").map((sector) => (
                          <SelectItem key={sector} value={sector}>
                            {sector}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="year">Ano</Label>
                    <Input
                      id="year"
                      value={formData.year}
                      onChange={(e) => handleInputChange("year", e.target.value)}
                      placeholder="Ex: 2023"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="location">Localização</Label>
                    <Input
                      id="location"
                      value={formData.location}
                      onChange={(e) => handleInputChange("location", e.target.value)}
                      placeholder="Ex: São Paulo, SP"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Etapa 2: Descrição do Projeto */}
            <div className="space-y-4">
              <div className="border-l-4 border-orange-500 pl-4">
                <h3 className="text-lg font-semibold text-orange-600">2. Descrição do Projeto</h3>
                <p className="text-sm text-muted-foreground">Contexto e narrativa</p>
              </div>
              
              <div className="space-y-4 pl-4">
                <div className="space-y-2">
                  <Label htmlFor="description">Descrição *</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => handleInputChange("description", e.target.value)}
                    placeholder="Descreva brevemente o case..."
                    rows={3}
                    required
                  />
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="challenge">Desafio</Label>
                    <Textarea
                      id="challenge"
                      value={formData.challenge}
                      onChange={(e) => handleInputChange("challenge", e.target.value)}
                      placeholder="Descreva o desafio enfrentado..."
                      rows={3}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="solution">Solução Implementada</Label>
                    <Textarea
                      id="solution"
                      value={formData.solution}
                      onChange={(e) => handleInputChange("solution", e.target.value)}
                      placeholder="Descreva a solução implementada..."
                      rows={3}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="summary">Resumo do Case</Label>
                  <Textarea
                    id="summary"
                    value={formData.summary}
                    onChange={(e) => handleInputChange("summary", e.target.value)}
                    placeholder="Resumo detalhado do case..."
                    rows={4}
                  />
                </div>
              </div>
            </div>

            {/* Etapa 3: Resultados e Métricas */}
            <div className="space-y-4">
              <div className="border-l-4 border-orange-500 pl-4">
                <h3 className="text-lg font-semibold text-orange-600">3. Resultados e Métricas</h3>
                <p className="text-sm text-muted-foreground">Outcomes alcançados</p>
              </div>
              
              <div className="space-y-4 pl-4">
                <div className="space-y-2">
                  <Label htmlFor="main_result">Resultado Principal *</Label>
                  <Input
                    id="main_result"
                    value={formData.main_result}
                    onChange={(e) => handleInputChange("main_result", e.target.value)}
                    placeholder="Ex: Aumento de 150% nas vendas online"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="results">Resultados Detalhados</Label>
                  <Textarea
                    id="results"
                    value={formData.results}
                    onChange={(e) => handleInputChange("results", e.target.value)}
                    placeholder="Liste os resultados alcançados (um por linha)..."
                    rows={4}
                  />
                </div>

                {/* Tags de Resultados */}
                <div className="space-y-2">
                  <Label>Tags de Resultados</Label>
                  <p className="text-xs text-muted-foreground">
                    Selecione as tags que melhor descrevem os resultados alcançados neste case
                  </p>
                  
                  {/* Tags Selecionadas */}
                  {selectedTags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-3">
                      {selectedTags.map((tag) => (
                        <Badge 
                          key={tag} 
                          variant="secondary" 
                          className="cursor-pointer hover:bg-secondary/80"
                          onClick={() => handleTagRemove(tag)}
                        >
                          {tag} ×
                        </Badge>
                      ))}
                    </div>
                  )}
                  
                  {/* Menu de Tags */}
                  <div className="border rounded-md p-4">
                    <div className="flex flex-wrap gap-2">
                      {availableTags.map((tag) => (
                        <Button
                          key={tag}
                          type="button"
                          variant={selectedTags.includes(tag) ? "default" : "outline"}
                          size="sm"
                          onClick={() => handleTagToggle(tag)}
                          className={
                            selectedTags.includes(tag)
                              ? "bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white border-orange-500"
                              : "hover:bg-orange-100 hover:border-orange-300 hover:text-orange-800"
                          }
                        >
                          {tag}
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Etapa 4: Detalhes Operacionais */}
            <div className="space-y-4">
              <div className="border-l-4 border-orange-500 pl-4">
                <h3 className="text-lg font-semibold text-orange-600">4. Detalhes Operacionais</h3>
                <p className="text-sm text-muted-foreground">Execução e contatos</p>
              </div>
              
              <div className="space-y-4 pl-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="duration">Duração</Label>
                    <Input
                      id="duration"
                      value={formData.duration}
                      onChange={(e) => handleInputChange("duration", e.target.value)}
                      placeholder="Ex: 6 meses"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="team_size">Tamanho da Equipe</Label>
                    <Input
                      id="team_size"
                      value={formData.team_size}
                      onChange={(e) => handleInputChange("team_size", e.target.value)}
                      placeholder="Ex: 12 profissionais"
                    />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="contact_name">Nome do Responsável</Label>
                    <Input
                      id="contact_name"
                      value={formData.contact_name}
                      onChange={(e) => handleInputChange("contact_name", e.target.value)}
                      placeholder="Ex: João Silva - Gerente de Projetos"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contact_email">Email de Contato</Label>
                    <Input
                      id="contact_email"
                      type="email"
                      value={formData.contact_email}
                      onChange={(e) => handleInputChange("contact_email", e.target.value)}
                      placeholder="Ex: joao@empresa.com"
                    />
                  </div>
                </div>
              </div>
            </div>

            <DialogFooter className="mt-6">
              <Button type="button" variant="outline" onClick={handleCancel}>
                Cancelar
              </Button>
              <Button type="submit" className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700">
                Registrar Case
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Modal de Registro com IA */}
      <Dialog open={isAIModalOpen} onOpenChange={handleAIModalOpenChange}>
        <DialogContent className="max-w-6xl max-h-[90vh] overflow-hidden">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-orange-500" />
              Registro com Inteligência Artificial
            </DialogTitle>
            <DialogDescription>
              Escolha um tipo de fonte e crie um case estruturado com Inteligência Artificial
            </DialogDescription>
            <div className="flex items-center gap-2 mb-2 justify-between w-full px-1">
              <div className="flex gap-2">
                <Button variant={aiInputType === 'text' ? 'default' : 'outline'} size="icon" aria-label="Texto" onClick={() => setAiInputType('text')}>
                  <FileText className="h-5 w-5" />
                </Button>
                <Button variant={aiInputType === 'file' ? 'default' : 'outline'} size="icon" aria-label="Arquivo" onClick={() => setAiInputType('file')}>
                  <File className="h-5 w-5" />
                </Button>
                <Button variant={aiInputType === 'video' ? 'default' : 'outline'} size="icon" aria-label="Vídeo" onClick={() => setAiInputType('video')}>
                  <Video className="h-5 w-5" />
                </Button>
                <Button variant={aiInputType === 'audio' ? 'default' : 'outline'} size="icon" aria-label="Áudio" onClick={() => setAiInputType('audio')}>
                  <Mic className="h-5 w-5" />
                </Button>
              </div>
              <Button
                type="button"
                className="h-7 px-3 min-w-fit ml-0 bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow hover:from-orange-600 hover:to-orange-700 text-xs rounded-full font-semibold"
                onClick={() => { setIsAIModalOpen(false); setIsModalOpen(true); }}
              >
                Registro Padrão
              </Button>
            </div>
          </DialogHeader>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[65vh]">
            {/* Painel Esquerdo: Input */}
            <div className="flex flex-col h-full">
              <div className="space-y-2 mb-4">
                {/* Input fonte dinâmica: Textarea para texto, input file para os outros tipos */}
                {aiInputType === 'text' && (
                <Textarea 
                  id="ai-content"
                    className="h-full min-h-[820px] resize-none mb-6"
                  placeholder="Ex: Relatório de projeto, descrição do desafio, resultados obtidos, documentos da empresa..."
                  value={aiInputContent}
                  onChange={(e) => setAiInputContent(e.target.value)}
                />
                )}
                {(aiInputType === 'file' || aiInputType === 'video' || aiInputType === 'audio') && (
                  <div className="mb-6 w-full flex flex-col items-center">
                    <label htmlFor="file-upload" className="w-full flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg cursor-not-allowed py-16 px-6 bg-gray-50 text-center transition">
                      {aiInputType === 'file' && <File className="h-12 w-12 mb-2 text-muted-foreground" />}
                      {aiInputType === 'video' && <Video className="h-12 w-12 mb-2 text-muted-foreground" />}
                      {aiInputType === 'audio' && <Mic className="h-12 w-12 mb-2 text-muted-foreground" />}
                      <span className="font-medium text-gray-500 text-base select-none">
                        {aiInputType === 'file' && 'Clique para selecionar arquivo'}
                        {aiInputType === 'video' && 'Clique para selecionar vídeo'}
                        {aiInputType === 'audio' && 'Clique para selecionar áudio'}
                      </span>
                      <input
                        id="file-upload"
                        type="file"
                        className="sr-only"
                        disabled
                      />
                    </label>
                    <span className="block mt-3 text-xs text-center font-medium text-gray-400 bg-neutral-200 rounded py-1 px-2">Funcionalidade será lançada em breve</span>
                  </div>
                )}
              </div>
              <Button 
                onClick={sendAIInputToWebhook}
                disabled={iaPreviewLoading || (aiInputType !== 'text' /* só habilitado para texto */ ? true : !aiInputContent.trim())}
                className="w-full mt-10 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold flex items-center justify-center"
              >
                {iaPreviewLoading ? "Processando…" : (
                  <>
                    <Brain className="mr-2 h-4 w-4" />
                    Gerar Case com Inteligência Artificial
                  </>
                )}
              </Button>
            </div>
            
            {/* Painel Direito: Preview */}
            <div className="flex flex-col h-full">
              
              <div className="flex-1 border rounded-lg p-4 overflow-y-auto bg-muted/30">
                {iaPreviewLoading && (
                  <div className="flex flex-col items-center justify-center min-h-[48vh] py-20">
                    <Loader />
                    <span className="font-medium text-base text-orange-600 mb-1">Gerando case com IA...</span>
                    <span className="text-muted-foreground text-sm">Isso pode levar alguns segundos.</span>
                  </div>
                )}
                {!iaPreviewLoading && !iaRedatorPreview && (
                  <div className="h-full flex flex-col justify-center items-center py-16 text-center text-muted-foreground">
                    <Brain className="h-12 w-12 mb-2 text-orange-300" />
                    <div className="font-medium text-base mb-1">O case gerado com IA aparecerá aqui</div>
                    <div className="text-sm">Selecione o tipo de fonte e clique no botão para gerar o preview.</div>
                  </div>
                )}
                {iaRedatorPreview && !iaPreviewLoading && (
                  <div className="mt-4">
                    {/* Navegação com setas */}
                    <div className="flex justify-center items-center gap-6 mb-4">
                      <button
                        onClick={() => iaPreviewPage > 1 && setIaPreviewPage(iaPreviewPage - 1)}
                        disabled={iaPreviewPage === 1}
                        className={`p-2 rounded-full border ${iaPreviewPage === 1 ? 'opacity-50 cursor-default' : 'hover:bg-orange-50'} transition`}
                      >
                        <ChevronLeft className="h-5 w-5 text-orange-600" />
                      </button>
                      
                      <button
                        onClick={() => iaPreviewPage < 4 && setIaPreviewPage(iaPreviewPage + 1)}
                        disabled={iaPreviewPage === 4}
                        className={`p-2 rounded-full border ${iaPreviewPage === 4 ? 'opacity-50 cursor-default' : 'hover:bg-orange-50'} transition`}
                      >
                        <ChevronRight className="h-5 w-5 text-orange-600" />
                      </button>
                    </div>
                    {/* Conteúdo das páginas do preview IA */}
                    <div className="rounded-lg border bg-muted/30 p-4">
                      {iaPreviewPage === 1 && (
                        <div className="flex flex-col gap-3">
                          {/* Titutlo em destaque */}
                          {iaRedatorPreview.titulo && (
                            <div className="mb-2 text-center">
                              <span className="text-1xl font-bold text-orange-700 block">
                                {iaRedatorPreview.titulo}
                              </span>
                            </div>
                          )}
                          {/* Mini-card Empresa */}
                          <div className="rounded-lg bg-white border p-3">
                            <div className="flex items-center gap-2"><Building2 className="h-5 w-5 text-orange-500 flex-shrink-0" /><span className="font-semibold text-orange-600 mr-2">Empresa</span></div>
                            <div className="mt-1 text-sm flex items-center group">
                              {iaEditField === "empresa" ? (
                      <Input 
                                  className="mt-1 text-sm"
                                  autoFocus
                                  value={iaEditValue}
                                  onChange={e => setIaEditValue(e.target.value)}
                                  onBlur={() => handleSaveIaEdit("empresa", iaEditValue)}
                                  onKeyDown={e => e.key === "Enter" && handleSaveIaEdit("empresa", iaEditValue)}
                                />
                              ) : (
                                <>
                                  <span>{iaRedatorPreview.empresa || '—'}</span>
                                  <Button size="icon" variant="ghost" onClick={() => {
                                    setIaEditField("empresa");
                                    setIaEditValue(iaRedatorPreview.empresa || "");
                                  }} className="ml-2 opacity-50 group-hover:opacity-100 p-1">
                                    <svg width="16" height="16" fill="none" stroke="currentColor"><path d="M12.8 4.8l-1.6-1.6a1.13 1.13 0 00-1.6 0L3.5 9.9a.6.6 0 00-.2.4l-.3 2.7a.6.6 0 00.7.7l2.7-.3c.1 0 .2-.1.3-.2l6.1-6.1a1.13 1.13 0 000-1.6z"/></svg>
                                  </Button>
                                </>
                              )}
                    </div>
                          </div>
                          <div className="rounded-lg bg-white border p-3">
                            <div className="flex items-center gap-2"><Users className="h-5 w-5 text-orange-500 flex-shrink-0" /><span className="font-semibold text-orange-600 mr-2">Tamanho (Funcionários)</span></div>
                            <div className="mt-1 text-sm flex items-center group">
                              {iaEditField === "tamanho_funcionarios" ? (
                        <Input 
                                  className="mt-1 text-sm"
                                  autoFocus
                                  value={iaEditValue}
                                  onChange={e => setIaEditValue(e.target.value)}
                                  onBlur={() => handleSaveIaEdit("tamanho_funcionarios", iaEditValue)}
                                  onKeyDown={e => e.key === "Enter" && handleSaveIaEdit("tamanho_funcionarios", iaEditValue)}
                                />
                              ) : (
                                <>
                                  <span>{iaRedatorPreview.tamanho_funcionarios || '—'}</span>
                                  <Button size="icon" variant="ghost" onClick={() => {
                                    setIaEditField("tamanho_funcionarios");
                                    setIaEditValue(iaRedatorPreview.tamanho_funcionarios || "");
                                  }} className="ml-2 opacity-50 group-hover:opacity-100 p-1">
                                    <svg width="16" height="16" fill="none" stroke="currentColor"><path d="M12.8 4.8l-1.6-1.6a1.13 1.13 0 00-1.6 0L3.5 9.9a.6.6 0 00-.2.4l-.3 2.7a.6.6 0 00.7.7l2.7-.3c.1 0 .2-.1.3-.2l6.1-6.1a1.13 1.13 0 000-1.6z"/></svg>
                                  </Button>
                                </>
                              )}
                      </div>
                          </div>
                          <div className="rounded-lg bg-white border p-3">
                            <div className="flex items-center gap-2"><TrendingUp className="h-5 w-5 text-orange-500 flex-shrink-0" /><span className="font-semibold text-orange-600 mr-2">Tamanho (Faturamento)</span></div>
                            <div className="mt-1 text-sm flex items-center group">
                              {iaEditField === "tamanho_faturamento" ? (
                        <Input 
                                  className="mt-1 text-sm"
                                  autoFocus
                                  value={iaEditValue}
                                  onChange={e => setIaEditValue(e.target.value)}
                                  onBlur={() => handleSaveIaEdit("tamanho_faturamento", iaEditValue)}
                                  onKeyDown={e => e.key === "Enter" && handleSaveIaEdit("tamanho_faturamento", iaEditValue)}
                                />
                              ) : (
                                <>
                                  <span>{iaRedatorPreview.tamanho_faturamento || '—'}</span>
                                  <Button size="icon" variant="ghost" onClick={() => {
                                    setIaEditField("tamanho_faturamento");
                                    setIaEditValue(iaRedatorPreview.tamanho_faturamento || "");
                                  }} className="ml-2 opacity-50 group-hover:opacity-100 p-1">
                                    <svg width="16" height="16" fill="none" stroke="currentColor"><path d="M12.8 4.8l-1.6-1.6a1.13 1.13 0 00-1.6 0L3.5 9.9a.6.6 0 00-.2.4l-.3 2.7a.6.6 0 00.7.7l2.7-.3c.1 0 .2-.1.3-.2l6.1-6.1a1.13 1.13 0 000-1.6z"/></svg>
                                  </Button>
                                </>
                              )}
                      </div>
                    </div>
                          <div className="rounded-lg bg-white border p-3">
                            <div className="flex items-center gap-2"><Calendar className="h-5 w-5 text-orange-500 flex-shrink-0" /><span className="font-semibold text-orange-600 mr-2">Ano</span></div>
                            <div className="mt-1 text-sm flex items-center group">
                              {iaEditField === "ano" ? (
                      <Input 
                                  className="mt-1 text-sm"
                                  autoFocus
                                  value={iaEditValue}
                                  onChange={e => setIaEditValue(e.target.value)}
                                  onBlur={() => handleSaveIaEdit("ano", iaEditValue)}
                                  onKeyDown={e => e.key === "Enter" && handleSaveIaEdit("ano", iaEditValue)}
                                />
                              ) : (
                                <>
                                  <span>{iaRedatorPreview.ano || '—'}</span>
                                  <Button size="icon" variant="ghost" onClick={() => {
                                    setIaEditField("ano");
                                    setIaEditValue(iaRedatorPreview.ano || "");
                                  }} className="ml-2 opacity-50 group-hover:opacity-100 p-1">
                                    <svg width="16" height="16" fill="none" stroke="currentColor"><path d="M12.8 4.8l-1.6-1.6a1.13 1.13 0 00-1.6 0L3.5 9.9a.6.6 0 00-.2.4l-.3 2.7a.6.6 0 00.7.7l2.7-.3c.1 0 .2-.1.3-.2l6.1-6.1a1.13 1.13 0 000-1.6z"/></svg>
                                  </Button>
                                </>
                              )}
                    </div>
                          </div>
                          <div className="rounded-lg bg-white border p-3">
                            <div className="flex items-center gap-2"><MapPin className="h-5 w-5 text-orange-500 flex-shrink-0" /><span className="font-semibold text-orange-600 mr-2">Localização</span></div>
                            <div className="mt-1 text-sm flex items-center group">
                              {iaEditField === "localizacao" ? (
                                <Input
                                  className="mt-1 text-sm"
                                  autoFocus
                                  value={iaEditValue}
                                  onChange={e => setIaEditValue(e.target.value)}
                                  onBlur={() => handleSaveIaEdit("localizacao", iaEditValue)}
                                  onKeyDown={e => e.key === "Enter" && handleSaveIaEdit("localizacao", iaEditValue)}
                                />
                              ) : (
                                <>
                                  <span>{iaRedatorPreview.localizacao || '—'}</span>
                                  <Button size="icon" variant="ghost" onClick={() => {
                                    setIaEditField("localizacao");
                                    setIaEditValue(iaRedatorPreview.localizacao || "");
                                  }} className="ml-2 opacity-50 group-hover:opacity-100 p-1">
                                    <svg width="16" height="16" fill="none" stroke="currentColor"><path d="M12.8 4.8l-1.6-1.6a1.13 1.13 0 00-1.6 0L3.5 9.9a.6.6 0 00-.2.4l-.3 2.7a.6.6 0 00.7.7l2.7-.3c.1 0 .2-.1.3-.2l6.1-6.1a1.13 1.13 0 000-1.6z"/></svg>
                                  </Button>
                                </>
                              )}
                            </div>
                          </div>
                          {/* Mini-card Setor */}
                          <div className="rounded-lg bg-white border p-3">
                            <div className="flex items-center gap-2">
                              <Users className="h-5 w-5 text-orange-500 flex-shrink-0" />
                              <span className="font-semibold text-orange-600 mr-2">Setor</span>
                            </div>
                            <div className="mt-1 text-sm flex items-center group">
                              {iaEditField === "setor" ? (
                                <Select
                                  value={iaEditValue}
                                  onValueChange={value => {
                                    handleSaveIaEdit("setor", value);
                                  }}
                                >
                                  <SelectTrigger className="w-full text-sm mt-1">
                                    <SelectValue placeholder="Selecione o setor" />
                                  </SelectTrigger>
                                  <SelectContent className="max-h-64 overflow-auto">
                                    {dynamicSectors.filter(s => s !== "Setor").map(sector => (
                                      <SelectItem key={sector} value={sector}>{sector}</SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              ) : (
                                <>
                                  <span>{iaRedatorPreview.setor || '—'}</span>
                                  <Button size="icon" variant="ghost" onClick={() => {
                                    setIaEditField("setor");
                                    setIaEditValue(iaRedatorPreview.setor || "");
                                  }} className="ml-2 opacity-50 group-hover:opacity-100 p-1">
                                    <svg width="16" height="16" fill="none" stroke="currentColor"><path d="M12.8 4.8l-1.6-1.6a1.13 1.13 0 00-1.6 0L3.5 9.9a.6.6 0 00-.2.4l-.3 2.7a.6.6 0 00.7.7l2.7-.3c.1 0 .2-.1.3-.2l6.1-6.1a1.13 1.13 0 000-1.6z"/></svg>
                                  </Button>
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                      )}
                      {iaPreviewPage === 2 && (
                        <div className="flex flex-col gap-3">
                          <div className="rounded-lg bg-white border p-3">
                            <div className="flex items-center gap-2"><TrendingUp className="h-5 w-5 text-orange-500 flex-shrink-0" /><span className="font-semibold text-orange-600 mr-2">Resultado Principal</span></div>
                            <div className="mt-1 text-sm flex items-center group">
                              {iaEditField === "resultado_principal" ? (
                                <Input
                                  className="mt-1 text-sm"
                                  autoFocus
                                  value={iaEditValue}
                                  onChange={e => setIaEditValue(e.target.value)}
                                  onBlur={() => handleSaveIaEdit("resultado_principal", iaEditValue)}
                                  onKeyDown={e => e.key === "Enter" && handleSaveIaEdit("resultado_principal", iaEditValue)}
                                />
                              ) : (
                                <>
                                  <span>{iaRedatorPreview.resultado_principal || '—'}</span>
                                  <Button size="icon" variant="ghost" onClick={() => {
                                    setIaEditField("resultado_principal");
                                    setIaEditValue(iaRedatorPreview.resultado_principal || "");
                                  }} className="ml-2 opacity-50 group-hover:opacity-100 p-1">
                                    <svg width="16" height="16" fill="none" stroke="currentColor"><path d="M12.8 4.8l-1.6-1.6a1.13 1.13 0 00-1.6 0L3.5 9.9a.6.6 0 00-.2.4l-.3 2.7a.6.6 0 00.7.7l2.7-.3c.1 0 .2-.1.3-.2l6.1-6.1a1.13 1.13 0 000-1.6z"/></svg>
                                  </Button>
                                </>
                              )}
                            </div>
                          </div>
                          <div className="rounded-lg bg-white border p-3">
                            <div className="flex items-center gap-2"><Calendar className="h-5 w-5 text-orange-500 flex-shrink-0" /><span className="font-semibold text-orange-600 mr-2">Duração</span></div>
                            <div className="mt-1 text-sm flex items-center group">
                              {iaEditField === "duracao" ? (
                                <Input
                                  className="mt-1 text-sm"
                                  autoFocus
                                  value={iaEditValue}
                                  onChange={e => setIaEditValue(e.target.value)}
                                  onBlur={() => handleSaveIaEdit("duracao", iaEditValue)}
                                  onKeyDown={e => e.key === "Enter" && handleSaveIaEdit("duracao", iaEditValue)}
                                />
                              ) : (
                                <>
                                  <span>{iaRedatorPreview.duracao || '—'}</span>
                                  <Button size="icon" variant="ghost" onClick={() => {
                                    setIaEditField("duracao");
                                    setIaEditValue(iaRedatorPreview.duracao || "");
                                  }} className="ml-2 opacity-50 group-hover:opacity-100 p-1">
                                    <svg width="16" height="16" fill="none" stroke="currentColor"><path d="M12.8 4.8l-1.6-1.6a1.13 1.13 0 00-1.6 0L3.5 9.9a.6.6 0 00-.2.4l-.3 2.7a.6.6 0 00.7.7l2.7-.3c.1 0 .2-.1.3-.2l6.1-6.1a1.13 1.13 0 000-1.6z"/></svg>
                                  </Button>
                                </>
                              )}
                            </div>
                          </div>
                          <div className="rounded-lg bg-white border p-3">
                            <div className="flex items-center gap-2"><Package className="h-5 w-5 text-orange-500 flex-shrink-0" /><span className="font-semibold text-orange-600 mr-2">Produto(s)</span></div>
                            <div className="mt-1 text-sm flex items-center group">
                              {iaEditField === "produto" ? (
                                <Input
                                  className="mt-1 text-sm"
                                  autoFocus
                                  value={iaEditValue}
                                  onChange={e => setIaEditValue(e.target.value)}
                                  onBlur={() => handleSaveIaEdit("produto", iaEditValue)}
                                  onKeyDown={e => e.key === "Enter" && handleSaveIaEdit("produto", iaEditValue)}
                                />
                              ) : (
                                <>
                                  <span>{iaRedatorPreview.produto || '—'}</span>
                                  <Button size="icon" variant="ghost" onClick={() => {
                                    setIaEditField("produto");
                                    setIaEditValue(iaRedatorPreview.produto || "");
                                  }} className="ml-2 opacity-50 group-hover:opacity-100 p-1">
                                    <svg width="16" height="16" fill="none" stroke="currentColor"><path d="M12.8 4.8l-1.6-1.6a1.13 1.13 0 00-1.6 0L3.5 9.9a.6.6 0 00-.2.4l-.3 2.7a.6.6 0 00.7.7l2.7-.3c.1 0 .2-.1.3-.2l6.1-6.1a1.13 1.13 0 000-1.6z"/></svg>
                                  </Button>
                                </>
                              )}
                            </div>
                          </div>
                          <div className="rounded-lg bg-white border p-3">
                            <div className="flex items-center gap-2"><FileText className="h-5 w-5 text-orange-500 flex-shrink-0" /><span className="font-semibold text-orange-600 mr-2">Sobre o Case</span></div>
                            <div className="mt-1 text-sm flex items-center group">
                              {iaEditField === "sobre_o_case" ? (
                      <Textarea 
                                  className="mt-1 text-sm"
                                  autoFocus
                                  value={iaEditValue}
                                  onChange={e => setIaEditValue(e.target.value)}
                                  onBlur={() => handleSaveIaEdit("sobre_o_case", iaEditValue)}
                                  onKeyDown={e => e.key === "Enter" && handleSaveIaEdit("sobre_o_case", iaEditValue)}
                                />
                              ) : (
                                <>
                                  <span>{iaRedatorPreview.sobre_o_case || '—'}</span>
                                  <Button size="icon" variant="ghost" onClick={() => {
                                    setIaEditField("sobre_o_case");
                                    setIaEditValue(iaRedatorPreview.sobre_o_case || "");
                                  }} className="ml-2 opacity-50 group-hover:opacity-100 p-1">
                                    <svg width="16" height="16" fill="none" stroke="currentColor"><path d="M12.8 4.8l-1.6-1.6a1.13 1.13 0 00-1.6 0L3.5 9.9a.6.6 0 00-.2.4l-.3 2.7a.6.6 0 00.7.7l2.7-.3c.1 0 .2-.1.3-.2l6.1-6.1a1.13 1.13 0 000-1.6z"/></svg>
                                  </Button>
                                </>
                              )}
                    </div>
                          </div>
                        </div>
                      )}
                      {iaPreviewPage === 3 && (
                        <div className="flex flex-col gap-3">
                          <div className="rounded-lg bg-white border p-3">
                            <div className="flex items-center gap-2"><Target className="h-5 w-5 text-orange-500 flex-shrink-0" /><span className="font-semibold text-orange-600 mr-2">Desafio</span></div>
                            <div className="mt-1 text-sm flex items-center group">
                              {iaEditField === "desafio" ? (
                      <Textarea 
                                  className="mt-1 text-sm"
                                  autoFocus
                                  value={iaEditValue}
                                  onChange={e => setIaEditValue(e.target.value)}
                                  onBlur={() => handleSaveIaEdit("desafio", iaEditValue)}
                                  onKeyDown={e => e.key === "Enter" && handleSaveIaEdit("desafio", iaEditValue)}
                                />
                              ) : (
                                <>
                                  <span>{iaRedatorPreview.desafio || '—'}</span>
                                  <Button size="icon" variant="ghost" onClick={() => {
                                    setIaEditField("desafio");
                                    setIaEditValue(iaRedatorPreview.desafio || "");
                                  }} className="ml-2 opacity-50 group-hover:opacity-100 p-1">
                                    <svg width="16" height="16" fill="none" stroke="currentColor"><path d="M12.8 4.8l-1.6-1.6a1.13 1.13 0 00-1.6 0L3.5 9.9a.6.6 0 00-.2.4l-.3 2.7a.6.6 0 00.7.7l2.7-.3c.1 0 .2-.1.3-.2l6.1-6.1a1.13 1.13 0 000-1.6z"/></svg>
                                  </Button>
                                </>
                              )}
                    </div>
                          </div>
                          <div className="rounded-lg bg-white border p-3">
                            <div className="flex items-center gap-2"><Wrench className="h-5 w-5 text-orange-500 flex-shrink-0" /><span className="font-semibold text-orange-600 mr-2">Solução Implementada</span></div>
                            <div className="mt-1 text-sm flex items-center group">
                              {iaEditField === "solucao_implementada" ? (
                      <Textarea 
                                  className="mt-1 text-sm"
                                  autoFocus
                                  value={iaEditValue}
                                  onChange={e => setIaEditValue(e.target.value)}
                                  onBlur={() => handleSaveIaEdit("solucao_implementada", iaEditValue)}
                                  onKeyDown={e => e.key === "Enter" && handleSaveIaEdit("solucao_implementada", iaEditValue)}
                                />
                              ) : (
                                <>
                                  <span>{iaRedatorPreview.solucao_implementada || '—'}</span>
                                  <Button size="icon" variant="ghost" onClick={() => {
                                    setIaEditField("solucao_implementada");
                                    setIaEditValue(iaRedatorPreview.solucao_implementada || "");
                                  }} className="ml-2 opacity-50 group-hover:opacity-100 p-1">
                                    <svg width="16" height="16" fill="none" stroke="currentColor"><path d="M12.8 4.8l-1.6-1.6a1.13 1.13 0 00-1.6 0L3.5 9.9a.6.6 0 00-.2.4l-.3 2.7a.6.6 0 00.7.7l2.7-.3c.1 0 .2-.1.3-.2l6.1-6.1a1.13 1.13 0 000-1.6z"/></svg>
                                  </Button>
                                </>
                              )}
                    </div>
                          </div>
                          <div className="rounded-lg bg-white border p-3">
                            <div className="flex items-center gap-2"><BarChart3 className="h-5 w-5 text-orange-500 flex-shrink-0" /><span className="font-semibold text-orange-600 mr-2">Resultados Alcançados</span></div>
                            <div className="mt-1 text-sm flex items-center group">
                              {iaEditField === "resultados_alcancados" ? (
                                <Textarea
                                  className="mt-1 text-sm"
                                  autoFocus
                                  value={iaEditValue}
                                  onChange={e => setIaEditValue(e.target.value)}
                                  onBlur={() => handleSaveIaEdit("resultados_alcancados", iaEditValue)}
                                  onKeyDown={e => e.key === "Enter" && handleSaveIaEdit("resultados_alcancados", iaEditValue)}
                                />
                              ) : (
                                <>
                                  <span>{iaRedatorPreview.resultados_alcancados || '—'}</span>
                                  <Button size="icon" variant="ghost" onClick={() => {
                                    setIaEditField("resultados_alcancados");
                                    setIaEditValue(iaRedatorPreview.resultados_alcancados || "");
                                  }} className="ml-2 opacity-50 group-hover:opacity-100 p-1">
                                    <svg width="16" height="16" fill="none" stroke="currentColor"><path d="M12.8 4.8l-1.6-1.6a1.13 1.13 0 00-1.6 0L3.5 9.9a.6.6 0 00-.2.4l-.3 2.7a.6.6 0 00.7.7l2.7-.3c.1 0 .2-.1.3-.2l6.1-6.1a1.13 1.13 0 000-1.6z"/></svg>
                                  </Button>
                                </>
                              )}
                    </div>
                  </div>
                        </div>
                      )}
                      {iaPreviewPage === 4 && (
                        <div className="flex flex-col gap-3">
                          <div className="rounded-lg bg-white border p-5 flex flex-col items-start gap-2">
                            <div className="flex items-center gap-2 mb-1">
                              <BookOpen className="h-5 w-5 text-orange-500" />
                              <span className="font-semibold text-orange-700 text-base">Resumo do Case</span>
                            </div>
                            <div className="mt-1 text-sm flex items-center group">
                              {iaEditField === "resumo_do_case" ? (
                                <Textarea
                                  className="mt-1 text-sm"
                                  autoFocus
                                  value={iaEditValue}
                                  onChange={e => setIaEditValue(e.target.value)}
                                  onBlur={() => handleSaveIaEdit("resumo_do_case", iaEditValue)}
                                  onKeyDown={e => e.key === "Enter" && handleSaveIaEdit("resumo_do_case", iaEditValue)}
                                />
                              ) : (
                                <>
                                  <span>{iaRedatorPreview.resumo_do_case || '—'}</span>
                                  <Button size="icon" variant="ghost" onClick={() => {
                                    setIaEditField("resumo_do_case");
                                    setIaEditValue(iaRedatorPreview.resumo_do_case || "");
                                  }} className="ml-2 opacity-50 group-hover:opacity-100 p-1">
                                    <svg width="16" height="16" fill="none" stroke="currentColor"><path d="M12.8 4.8l-1.6-1.6a1.13 1.13 0 00-1.6 0L3.5 9.9a.6.6 0 00-.2.4l-.3 2.7a.6.6 0 00.7.7l2.7-.3c.1 0 .2-.1.3-.2l6.1-6.1a1.13 1.13 0 000-1.6z"/></svg>
                                  </Button>
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={handleAICancel}>
              Cancelar
            </Button>
            <Button 
              onClick={saveGeneratedCase}
              disabled={!iaRedatorPreview}
              className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700"
            >
              Registrar Case
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <ConfirmCloseModal />
    </Layout>
  );
}
