import { supabase } from '@/lib/supabase';
import type { Case, CaseFormData } from '@/types/case';

/**
 * Busca todos os cases do banco de dados
 */
export async function getCases(): Promise<Case[]> {
  const { data, error } = await supabase
    .from('cases')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Erro ao buscar cases:', error);
    throw new Error('Não foi possível carregar os cases');
  }

  return data || [];
}

/**
 * Busca um case específico pelo ID
 */
export async function getCaseById(id: string): Promise<Case | null> {
  const { data, error } = await supabase
    .from('cases')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    console.error('Erro ao buscar case:', error);
    return null;
  }

  return data;
}

/**
 * Cria um novo case no banco de dados
 */
export async function createCase(caseData: CaseFormData): Promise<Case> {
  const { data, error } = await supabase
    .from('cases')
    .insert([caseData])
    .select()
    .single();

  if (error) {
    console.error('Erro ao criar case:', error);
    throw new Error('Não foi possível criar o case');
  }

  return data;
}

/**
 * Atualiza um case existente
 */
export async function updateCase(id: string, caseData: Partial<CaseFormData>): Promise<Case> {
  const { data, error } = await supabase
    .from('cases')
    .update(caseData)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    console.error('Erro ao atualizar case:', error);
    throw new Error('Não foi possível atualizar o case');
  }

  return data;
}

/**
 * Deleta um case do banco de dados
 */
export async function deleteCase(id: string): Promise<void> {
  const { error } = await supabase
    .from('cases')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Erro ao deletar case:', error);
    throw new Error('Não foi possível deletar o case');
  }
}

