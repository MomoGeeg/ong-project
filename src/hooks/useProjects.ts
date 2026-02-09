import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import type { SupabaseClient } from '@supabase/supabase-js';

export type ProjectStatus = 'planning' | 'in-progress' | 'completed' | 'on-hold';

export interface Project {
  id: string;
  name: string;
  description: string | null;
  status: ProjectStatus;
  start_date: string;
  end_date: string | null;
  budget: number | null;
  created_at: string;
  updated_at: string;
}

export interface CreateProjectInput {
  name: string;
  description?: string;
  status?: ProjectStatus;
  start_date: string;
  end_date?: string;
  budget?: number;
}

interface UpdateProjectInput extends Partial<CreateProjectInput> {
  id: string;
}

export const useProjects = () => {
  const queryClient = useQueryClient();

  const { data: projects = [], isLoading, error } = useQuery<Project[], Error>({
    queryKey: ['projects'],
    queryFn: async () => {
      const { data, error } = await (supabase as SupabaseClient)
        .from('projects')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data as Project[];
    },
  });

  const createMutation = useMutation<Project, Error, CreateProjectInput>({
    mutationFn: async (input) => {
      const { data, error } = await (supabase as SupabaseClient)
        .from('projects')
        .insert([
          {
            name: input.name,
            description: input.description || null,
            status: input.status || 'planning',
            start_date: input.start_date,
            end_date: input.end_date || null,
            budget: input.budget || null,
          },
        ])
        .select()
        .single();

      if (error) throw error;
      return data as Project;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
      toast.success('Projet créé avec succès');
    },
    onError: (error: Error) => {
      console.error('Erreur lors de la création du projet:', error);
      toast.error('Erreur lors de la création du projet');
    },
  });

  const updateMutation = useMutation<Project, Error, UpdateProjectInput>({
    mutationFn: async ({ id, ...input }) => {
      const { data, error } = await (supabase as SupabaseClient)
        .from('projects')
        .update(input)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data as Project;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
      toast.success('Projet mis à jour avec succès');
    },
    onError: (error: Error) => {
      console.error('Erreur lors de la mise à jour du projet:', error);
      toast.error('Erreur lors de la mise à jour du projet');
    },
  });

  const deleteMutation = useMutation<void, Error, string>({
    mutationFn: async (id) => {
      const { error } = await (supabase as SupabaseClient)
        .from('projects')
        .delete()
        .eq('id', id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
      toast.success('Projet supprimé avec succès');
    },
    onError: (error: Error) => {
      console.error('Erreur lors de la suppression du projet:', error);
      toast.error('Erreur lors de la suppression du projet');
    },
  });

  return {
    projects,
    isLoading,
    error,
    createProject: createMutation.mutate,
    updateProject: updateMutation.mutate,
    deleteProject: deleteMutation.mutate,
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,
  };
};