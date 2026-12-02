import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPublicacionPorSlug } from '@/server/repositories/publicacionesRepository';

interface BloqueItem {
  id: number;
  orden: number;
  tipo_bloque: 'parrafo' | 'subtitulo' | 'imagen' | 'cita' | 'enlace';
  contenido: string;
  pie_de_foto: string | null;
}

function renderBloque(bloque: BloqueItem) {
  switch (bloque.tipo_bloque) {
    case 'subtitulo':
      return (
        <h2
          key={bloque.id}
          className="pt-4 text-xl font-semibold tracking-tight text-neutral-900"
        >
          {bloque.contenido}
        </h2>
      );

    case 'cita':
      return (
        <blockquote
          key={bloque.id}
          className="border-l-4 border-neutral-300 pl-4 italic text-neutral-700"
        >
          <p>{bloque.contenido}</p>
          {bloque.pie_de_foto && (
            <footer className="mt-1 text-xs not-italic text-neutral-500">
              {bloque.pie_de_foto}
            </footer>
          )}
        </blockquote>
      );

    case 'imagen':
      return (
        <figure key={bloque.id} className="space-y-2">
          <img
            src={bloque.contenido}
            alt={bloque.pie_de_foto ?? 'Imagen del contenido'}
            className="w-full rounded-lg border border-neutral-200 object-cover"
          />
          {bloque.pie_de_foto && (
            <figcaption className="text-xs text-neutral-500">
              {bloque.pie_de_foto}
            </figcaption>
          )}
        </figure>
      );

    case 'enlace':
      return (
        <div key={bloque.id} className="pt-1">
          <a
            href={bloque.contenido}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-md border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-100"
          >
            {bloque.pie_de_foto || bloque.contenido} ↗
          </a>
        </div>
      );

    case 'parrafo':
    default:
      return (
        <p key={bloque.id} className="leading-relaxed text-neutral-800">
          {bloque.contenido}
        </p>
      );
  }
}

async function PublicacionDetalleContenido({
  paramsPromise,
}: {
  paramsPromise: Promise<{ slug: string }>;
}) {
  const { slug } = await paramsPromise;
  const publicacion = await getPublicacionPorSlug(slug);

  if (!publicacion) {
    notFound();
  }

  const evento = Array.isArray(publicacion.eventos)
    ? publicacion.eventos[0]
    : publicacion.eventos;

  return (
    <article className="mx-auto max-w-3xl space-y-6">
      <div>
        <Link
          href="/#publicaciones"
          className="text-sm text-neutral-600 hover:text-neutral-900"
        >
          ← Volver a publicaciones
        </Link>
      </div>

      <header className="space-y-3 border-b border-neutral-200 pb-6">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium uppercase text-neutral-600">
          <span className="rounded bg-neutral-100 px-2 py-0.5 text-neutral-800">
            {publicacion.tipo}
          </span>
          {publicacion.fecha_escritura && (
            <span>{publicacion.fecha_escritura}</span>
          )}
        </div>

        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
          {publicacion.titulo}
        </h1>

        {publicacion.copete && (
          <p className="text-base leading-relaxed text-neutral-600 sm:text-lg">
            {publicacion.copete}
          </p>
        )}

        {publicacion.imagen_portada_url && (
          <img
            src={publicacion.imagen_portada_url}
            alt={publicacion.titulo}
            className="mt-4 w-full rounded-lg border border-neutral-200 object-cover"
          />
        )}
      </header>

      {evento && (
        <section className="rounded-lg border border-neutral-200 bg-white p-4 text-sm text-neutral-700 space-y-1">
          <p className="font-semibold text-neutral-900">Datos del encuentro</p>
          <p>Modalidad: <span className="capitalize">{evento.modalidad}</span></p>
          <p>Lugar / Enlace: {evento.ubicacion_o_enlace}</p>
          <p>Inicio: {new Date(evento.fecha_inicio).toLocaleString('es-AR')}</p>
        </section>
      )}

      <div className="space-y-4 text-base">
        {publicacion.bloques_publicacion.length === 0 ? (
          <p className="text-sm text-neutral-500">
            Este contenido aún no tiene bloques cargados.
          </p>
        ) : (
          publicacion.bloques_publicacion.map((bloque: BloqueItem) =>
            renderBloque(bloque)
          )
        )}
      </div>
    </article>
  );
}

export default function PublicacionDetallePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<p className="text-sm text-neutral-500">Cargando contenido...</p>}>
      <PublicacionDetalleContenido paramsPromise={params} />
    </Suspense>
  );
}