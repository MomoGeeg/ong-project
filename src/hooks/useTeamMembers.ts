import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import type { SupabaseClient } from '@supabase/supabase-js';

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  department: string | null;
  role: string;
  join_date: string;
  created_at: string;
  updated_at: string;
}

export interface CreateTeamMemberInput {
  name: string;
  email: string;
  phone?: string;
  department?: string;
  role: string;
  join_date?: string;
}

export const useTeamMembers = () => {
  const queryClient = useQueryClient();

  const { data: members = [], isLoading, error } = useQuery<TeamMember[], Error>({
    queryKey: ['team-members'],
    queryFn: async () => {
      const { data, error } = await (supabase as SupabaseClient)
        .from('team_members')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data as TeamMember[];
    },
  });

  const createMutation = useMutation<TeamMember, Error, CreateTeamMemberInput>({
    mutationFn: async (input) => {
      const { data, error } = await (supabase as SupabaseClient)
        .from('team_members')
        .insert([
          {
            name: input.name,
            email: input.email,
            phone: input.phone || null,
            department: input.department || null,
            role: input.role,
            join_date: input.join_date || new Date().toISOString().split('T')[0],
          },
        ])
        .select()
        .single();

      if (error) throw error;
      return data as TeamMember;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['team-members'] });
      toast.success('Membre ajouté avec succès');
    },
    onError: (error: Error) => {
      console.error("Erreur lors de l'ajout du membre:", error);
      toast.error("Erreur lors de l'ajout du membre");
    },
  });

  const updateMutation = useMutation<TeamMember, Error, CreateTeamMemberInput & { id: string }>({
    mutationFn: async ({ id, ...input }) => {
      const { data, error } = await (supabase as SupabaseClient)
        .from('team_members')
        .update(input)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data as TeamMember;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['team-members'] });
      toast.success('Membre mis à jour avec succès');
    },
    onError: (error: Error) => {
      console.error('Erreur lors de la mise à jour du membre:', error);
      toast.error('Erreur lors de la mise à jour du membre');
    },
  });

  const deleteMutation = useMutation<void, Error, string>({
    mutationFn: async (id) => {
      const { error } = await (supabase as SupabaseClient)
        .from('team_members')
        .delete()
        .eq('id', id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['team-members'] });
      toast.success('Membre supprimé avec succès');
    },
    onError: (error: Error) => {
      console.error('Erreur lors de la suppression du membre:', error);
      toast.error('Erreur lors de la suppression du membre');
    },
  });

  return {
    members,
    isLoading,
    error,
    addMember: createMutation.mutate,
    updateMember: updateMutation.mutate,
    removeMember: deleteMutation.mutate,
    isAdding: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    isRemoving: deleteMutation.isPending,
  };
};