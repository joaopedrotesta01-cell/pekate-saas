// Tipo completo do Case (conforme estrutura do Supabase)
export interface Case {
  id: string;
  title: string;
  company: string;
  product: string;
  sector: string;
  description: string;
  main_result: string;
  company_size?: string | null;
  company_revenue?: string | null;
  segment?: string | null;
  year?: string | null;
  location?: string | null;
  challenge?: string | null;
  solution?: string | null;
  summary?: string | null;
  results?: string | null;
  tags?: string[] | null;
  duration?: string | null;
  team_size?: string | null;
  contact_name?: string | null;
  contact_email?: string | null;
  created_at: string;
  updated_at: string;
}

// Tipo para formulário de criação (sem campos auto-gerados)
export interface CaseFormData {
  title: string;
  company: string;
  product: string;
  sector: string;
  description: string;
  main_result: string;
  company_size?: string;
  company_revenue?: string;
  segment?: string;
  year?: string;
  location?: string;
  challenge?: string;
  solution?: string;
  summary?: string;
  results?: string;
  tags?: string[];
  duration?: string;
  team_size?: string;
  contact_name?: string;
  contact_email?: string;
}

// Tipo para exibição nos cards (compatível com o mock antigo)
export interface CaseCardData {
  id: string;
  title: string;
  company: string;
  product: string;
  sector: string;
  segment?: string;
  result: string; // Mapeado de main_result
  description: string;
  tags: string[];
}

