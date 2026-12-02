import { createServerSupabaseClient } from '@/lib/supabase/server';

export interface AreaItem {
  id: number;
  nombre: string;
  slug: string;
  descripcion: string | null;
}

export async function getAreas(): Promise<AreaItem[]> {
  const supabase = createServerSupabaseClient();

  const { data, error } = await supabase
    .from('areas')
    .select('id, nombre, slug, descripcion')
    .order('nombre', { ascending: true });

  if (error) {
    throw new Error(`Error al consultar áreas: ${error.message}`);
  }

  return data ?? [];
}