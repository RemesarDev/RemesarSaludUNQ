import { createServerSupabaseClient } from '@/lib/supabase/server';

export interface PublicacionResumen {
  id: number;
  tipo: string;
  titulo: string;
  slug: string;
  copete: string | null;
  imagen_portada_url: string | null;
  destacado: boolean;
  fecha_escritura: string | null;
  area_id: number | null;
}

export interface BloquePublicacion {
  id: number;
  orden: number;
  tipo_bloque: 'parrafo' | 'subtitulo' | 'imagen' | 'cita' | 'enlace';
  contenido: string;
  pie_de_foto: string | null;
}

export interface EventoPublicacion {
  id: number;
  fecha_inicio: string;
  fecha_fin: string | null;
  modalidad: 'presencial' | 'virtual' | 'hibrida';
  ubicacion_o_enlace: string;
}

export interface PublicacionDetalle extends PublicacionResumen {
  fecha_subida: string;
  bloques_publicacion: BloquePublicacion[];
  eventos: EventoPublicacion[] | EventoPublicacion | null;
}

export async function getPublicacionesPublicadas(limit = 6): Promise<PublicacionResumen[]> {
  const supabase = createServerSupabaseClient();

  const { data, error } = await supabase
    .from('publicaciones')
    .select('id, tipo, titulo, slug, copete, imagen_portada_url, destacado, fecha_escritura, area_id')
    .eq('estado', 'publicado')
    .order('destacado', { ascending: false })
    .order('id', { ascending: false })
    .limit(limit);

  if (error) {
    throw new Error(`Error al consultar publicaciones publicadas: ${error.message}`);
  }

  return data ?? [];
}

export async function getPublicacionPorSlug(slug: string): Promise<PublicacionDetalle | null> {
  const supabase = createServerSupabaseClient();

  const { data, error } = await supabase
    .from('publicaciones')
    .select(`
      id,
      tipo,
      titulo,
      slug,
      copete,
      imagen_portada_url,
      destacado,
      fecha_escritura,
      fecha_subida,
      area_id,
      bloques_publicacion (
        id,
        orden,
        tipo_bloque,
        contenido,
        pie_de_foto
      ),
      eventos (
        id,
        fecha_inicio,
        fecha_fin,
        modalidad,
        ubicacion_o_enlace
      )
    `)
    .eq('slug', slug)
    .eq('estado', 'publicado')
    .maybeSingle();

  if (error) {
    throw new Error(`Error al consultar la publicación "${slug}": ${error.message}`);
  }

  if (!data) {
    return null;
  }

  const bloquesOrdenados = [...(data.bloques_publicacion ?? [])].sort(
    (a, b) => a.orden - b.orden
  ) as BloquePublicacion[];

  return {
    ...data,
    bloques_publicacion: bloquesOrdenados,
  } as PublicacionDetalle;
}