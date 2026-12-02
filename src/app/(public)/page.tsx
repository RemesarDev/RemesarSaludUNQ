import { Suspense } from 'react';
import { LandingFeed } from '@/components/public/LandingFeed';

function LandingFeedFallback() {
  return (
    <div className="space-y-8 text-sm text-neutral-500">
      <p>Cargando áreas y publicaciones...</p>
    </div>
  );
}

export default function PublicHomePage() {
  return (
    <div className="space-y-12">
      <section className="space-y-3">
        <p className="text-xs font-medium uppercase tracking-wider text-neutral-500">
          Grupo de Investigación
        </p>
        <h1 className="text-3xl font-bold tracking-tight">
          Producción académica, líneas de trabajo y actividades
        </h1>
        <p className="max-w-2xl text-neutral-600">
          Espacio institucional para difundir áreas de investigación, publicaciones y convocatorias del grupo.
        </p>
      </section>

      <Suspense fallback={<LandingFeedFallback />}>
        <LandingFeed />
      </Suspense>
    </div>
  );
}