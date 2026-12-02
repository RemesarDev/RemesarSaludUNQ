import Link from 'next/link';

interface FooterProps {
  siteName?: string;
  description?: string;
  year?: number;
}

export function Footer({
  siteName = 'Portal de Investigación',
  description = 'Producción académica, líneas de trabajo y novedades del grupo.',
  year = 2026,
}: FooterProps) {
  return (
    <footer className="mt-16 border-t border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-8 text-sm text-neutral-600 sm:flex-row sm:items-end sm:justify-between sm:px-6">
        <div className="space-y-1">
          <p className="font-semibold text-neutral-900">{siteName}</p>
          <p className="max-w-md text-neutral-600">{description}</p>
        </div>

        <div className="flex flex-col gap-2 sm:items-end">
          <div className="flex items-center gap-4">
            <Link href="/#areas" className="hover:text-neutral-900">
              Áreas
            </Link>
            <Link href="/#publicaciones" className="hover:text-neutral-900">
              Publicaciones
            </Link>
          </div>
          <p className="text-xs text-neutral-500">
            © {year} {siteName}. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}