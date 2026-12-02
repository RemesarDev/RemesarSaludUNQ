import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { getAreas } from '@/server/repositories/areasRepository';
import { getPublicacionesPublicadas } from '@/server/repositories/publicacionesRepository';

export async function LandingFeed() {
  const [areas, publicaciones] = await Promise.all([
    getAreas(),
    getPublicacionesPublicadas(6),
  ]);

  return (
    <div className="space-y-12">
      <section id="areas" className="space-y-4">
        <h2 className="text-xl font-semibold">Áreas de investigación</h2>
        {areas.length === 0 ? (
          <p className="text-sm text-neutral-500">No hay áreas cargadas todavía.</p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {areas.map((area) => (
              <Card key={area.id}>
                <h3 className="text-lg font-semibold">{area.nombre}</h3>
                {area.descripcion && (
                  <p className="mt-2 text-sm text-neutral-600">{area.descripcion}</p>
                )}
              </Card>
            ))}
          </div>
        )}
      </section>

      <section id="publicaciones" className="space-y-4">
        <h2 className="text-xl font-semibold">Publicaciones recientes</h2>
        {publicaciones.length === 0 ? (
          <p className="text-sm text-neutral-500">No hay publicaciones publicadas por el momento.</p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {publicaciones.map((pub) => (
              <Card key={pub.id} className="flex flex-col justify-between gap-4">
                <div>
                  <span className="inline-block rounded bg-neutral-100 px-2 py-0.5 text-xs font-medium uppercase text-neutral-700">
                    {pub.tipo}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold">
                    <Link
                      href={`/publicaciones/${pub.slug}`}
                      className="hover:underline"
                    >
                      {pub.titulo}
                    </Link>
                  </h3>
                  {pub.copete && (
                    <p className="mt-2 text-sm text-neutral-600">{pub.copete}</p>
                  )}
                </div>

                <div>
                  <Link
                    href={`/publicaciones/${pub.slug}`}
                    className="text-sm font-medium text-neutral-900 hover:underline"
                  >
                    Leer más →
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}