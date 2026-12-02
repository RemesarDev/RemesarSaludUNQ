import { Hono } from 'hono';
import { z } from 'zod';
import { getAreas } from '@/server/repositories/areasRepository';
import { getPublicacionesPublicadas } from '@/server/repositories/publicacionesRepository';

const landingQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(20).optional().default(6),
});

export const landingRoute = new Hono();

landingRoute.get('/landing', async (c) => {
  const parsed = landingQuerySchema.safeParse({
    limit: c.req.query('limit'),
  });

  if (!parsed.success) {
    return c.json(
      {
        error: 'Parámetros inválidos',
        details: z.flattenError(parsed.error),
      },
      400
    );
  }

  try {
    const [areas, publicaciones] = await Promise.all([
      getAreas(),
      getPublicacionesPublicadas(parsed.data.limit),
    ]);

    return c.json({
      areas,
      publicaciones,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Error interno del servidor';
    return c.json({ error: message }, 500);
  }
});