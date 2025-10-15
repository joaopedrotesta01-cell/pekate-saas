import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Building2, TrendingUp, Users, Calendar, MapPin, ExternalLink, Package, FileText, Target, Wrench, BarChart3, BookOpen, Loader2, Download } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { getCaseById } from "@/services/casesService";
import type { Case } from "@/types/case";
import jsPDF from "jspdf";

export default function CaseDetalhes() {
  const navigate = useNavigate();
  const { id } = useParams();

  // Estados para dados do Supabase
  const [currentCase, setCurrentCase] = useState<Case | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Buscar case do Supabase ao carregar a página
  useEffect(() => {
    async function fetchCase() {
      if (!id) {
        setError('ID do case não fornecido');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        const caseData = await getCaseById(id);
        
        if (!caseData) {
          setError('Case não encontrado');
        } else {
          setCurrentCase(caseData);
        }
      } catch (err) {
        setError('Erro ao carregar case. Tente novamente.');
        console.error('Erro ao buscar case:', err);
      } finally {
        setLoading(false);
      }
    }
    
    fetchCase();
  }, [id]);

  // Função para gerar o PDF do case
  function handleDownloadPDF() {
    if (!currentCase) return;
    const doc = new jsPDF({orientation: 'p', unit: 'pt', format: 'a4'});
    const pageWidth = doc.internal.pageSize.getWidth();
    const startX = 50, valueX = 180, colGap = 16;
    let y = 60;

    // Título centralizado
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(18);
    doc.text(currentCase.title || 'Case', pageWidth / 2, y, { align: 'center' });
    y += 28;

    // Renderizar campos principais SEM box fixo, todos adaptados em altura dinâmica
    const fields = [
      ['Empresa', currentCase.company],
      ['Setor', currentCase.sector],
      ['Produto(s)', currentCase.product],
      ['Ano', currentCase.year],
      ['Duração', currentCase.duration],
      ['Localização', currentCase.location],
      ['Tamanho (Funcionários)', currentCase.team_size],
      ['Tamanho (Faturamento)', currentCase.company_revenue],
    ];
    doc.setFontSize(12);
    fields.forEach(([label, value], i) => {
      doc.setFont('helvetica', 'bold');
      doc.text(`${label}:`, startX, y);
      doc.setFont('helvetica', 'normal');
      // para o campo faturamento: cortar largura, considerar padding extra acima
      let width = pageWidth - valueX - startX - colGap;
      if(label === 'Tamanho (Faturamento)') {
        y += 4; // padding extra acima
        width = pageWidth - valueX - startX - colGap - 40; // um pouco mais estreito
      }
      const valueLines = doc.splitTextToSize(value || '—', width);
      doc.text(valueLines, valueX, y);
      y += valueLines.length * 16 + 3;
    });
    y += 8;

    // Campos maiores: cada bloco separado, calcular linhas ocupadas para y
    function addSection(label, text) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(13);
      doc.text(label, startX, y);
      y += 15;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(12);
      const lines = doc.splitTextToSize(text || '—', pageWidth - startX - 40);
      doc.text(lines, startX, y);
      y += lines.length * 16 + 8;
    }

    addSection('Resultado Principal', currentCase.main_result);
    addSection('Resumo do Case', currentCase.summary);
    addSection('Sobre o Case', currentCase.description);
    addSection('Desafio', currentCase.challenge);
    addSection('Solução Implementada', currentCase.solution);

    // Resultados Alcançados
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.text('Resultados Alcançados', startX, y);
    y += 15;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(12);
    if(Array.isArray(resultsArray) && resultsArray.length > 0){
      for(const result of resultsArray){
        const lines = doc.splitTextToSize(result, pageWidth - startX - 40);
        doc.text("•", startX + 5, y + 8);
        doc.text(lines, startX + 18, y + 8);
        y += lines.length * 16 + 5;
      }
    } else {
      doc.text('—', startX + 10, y);
      y += 18;
    }

    // Tags
    if(Array.isArray(currentCase.tags) && currentCase.tags.length > 0){
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(13);
      doc.text('Tags', startX, y);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(12);
      const tagLines = doc.splitTextToSize(currentCase.tags.join(', '), pageWidth - startX - 40);
      doc.text(tagLines, startX + 40, y);
      y += tagLines.length * 16 + 5;
    }
    doc.save((currentCase.title || 'case') + '.pdf');
  }

  // Renderizar estados de loading e error
  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <Loader2 className="h-8 w-8 animate-spin text-orange-500" />
          <span className="ml-3 text-muted-foreground">Carregando case...</span>
        </div>
      </Layout>
    );
  }

  if (error || !currentCase) {
    return (
      <Layout>
        <div className="space-y-8">
          <Button
            variant="ghost"
            onClick={() => navigate("/workspace/banco-cases")}
            className="mb-4"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Voltar para Cases
          </Button>
          <div className="text-center py-12">
            <p className="text-red-500 mb-4">{error || 'Case não encontrado'}</p>
            <Button 
              onClick={() => navigate("/workspace/banco-cases")}
              variant="outline"
            >
              Voltar para Cases
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

  // Processar results (string separada por quebras de linha → array)
  const resultsArray = currentCase.results 
    ? currentCase.results.split('\n').filter(r => r.trim())
    : [];

  return (
    <Layout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <Button
            variant="ghost"
            onClick={() => navigate("/workspace/banco-cases")}
            className="mb-4"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Voltar para Cases
          </Button>
          
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary/80">
                <Building2 className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-foreground">{currentCase.title}</h1>
                <p className="text-sm text-muted-foreground">{currentCase.company}</p>
              </div>
              {/* Botão PDF */}
              <Button
                size="icon"
                variant="ghost"
                className="ml-4 text-orange-600 border border-orange-200 hover:bg-orange-100 hover:text-orange-800 shadow-none"
                title="Download PDF"
                onClick={handleDownloadPDF}
              >
                <Download className="h-5 w-5" />
              </Button>
            </div>
            <Badge className="text-sm bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white border-orange-500">
              {currentCase.sector}
            </Badge>
          </div>
        </div>

        {/* Informações Principais */}
        <div className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-orange-500" />
                Resultado Principal
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg font-semibold text-orange-600">{currentCase.main_result}</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Calendar className="h-4 w-4 text-orange-500" />
                Duração
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg font-semibold">{currentCase.duration}</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Package className="h-4 w-4 text-orange-500" />
                Produto(s)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg font-semibold">{currentCase.product}</p>
            </CardContent>
          </Card>
        </div>

        {/* Descrição */}
        <Card>
          <CardHeader>
            <CardTitle className="text-black flex items-center gap-2">
              <FileText className="h-5 w-5 text-orange-500" />
              Sobre o Case
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground leading-relaxed">
              {currentCase.description}
            </p>
            <div className="flex flex-wrap gap-2 mt-4">
              {(Array.isArray(currentCase.tags) ? currentCase.tags : []).map((tag, index) => (
                <Badge key={index} variant="outline">
                  {tag}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Desafio */}
        <Card>
          <CardHeader>
            <CardTitle className="text-black flex items-center gap-2">
              <Target className="h-5 w-5 text-orange-500" />
              Desafio
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground leading-relaxed">
              {currentCase.challenge}
            </p>
          </CardContent>
        </Card>

        {/* Solução */}
        <Card>
          <CardHeader>
            <CardTitle className="text-black flex items-center gap-2">
              <Wrench className="h-5 w-5 text-orange-500" />
              Solução Implementada
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground leading-relaxed">
              {currentCase.solution}
            </p>
          </CardContent>
        </Card>

        {/* Resultados */}
        <Card>
          <CardHeader>
            <CardTitle className="text-black flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-orange-500" />
              Resultados Alcançados
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {resultsArray.map((result, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-orange-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-muted-foreground">{result}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Resumo do Case */}
        <Card>
          <CardHeader>
            <CardTitle className="text-black flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-orange-500" />
              Resumo do Case
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground leading-relaxed text-justify">
              {currentCase.summary}
            </p>
          </CardContent>
        </Card>

        {/* Informações Adicionais */}
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-base text-black">Informações do Projeto</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <Calendar className="h-4 w-4 text-orange-500" />
                <div>
                  <p className="text-sm font-medium">Ano</p>
                  <p className="text-sm text-muted-foreground">{currentCase.year}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-orange-500" />
                <div>
                  <p className="text-sm font-medium">Localização</p>
                  <p className="text-sm text-muted-foreground">{currentCase.location}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Building2 className="h-4 w-4 text-orange-500" />
                <div>
                  <p className="text-sm font-medium">Setor</p>
                  <p className="text-sm text-muted-foreground">{currentCase.sector}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base text-black">Informações da Empresa</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <Building2 className="h-4 w-4 text-orange-500" />
                <div>
                  <p className="text-sm font-medium">Nome da Empresa</p>
                  <p className="text-sm text-muted-foreground">{currentCase.company}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Users className="h-4 w-4 text-orange-500" />
                <div>
                  <p className="text-sm font-medium">Tamanho (Funcionários)</p>
                  <p className="text-sm text-muted-foreground">{currentCase.team_size || 'Não informado'}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <TrendingUp className="h-4 w-4 text-orange-500" />
                <div>
                  <p className="text-sm font-medium">Tamanho (Faturamento)</p>
                  <p className="text-sm text-muted-foreground">{currentCase.company_revenue || 'Não informado'}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}
