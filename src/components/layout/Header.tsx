import Link from 'next/link';

interface NavItem {
  label: string;
  href: string;
}

interface HeaderProps {
  siteName?: string;
  navItems?: NavItem[];
}

const DEFAULT_NAV_ITEMS: NavItem[] = [
  { label: 'Áreas', href: '/#areas' },
  { label: 'Publicaciones', href: '/#publicaciones' },
];

export function Header({
  siteName = 'Portal de Investigación',
  navItems = DEFAULT_NAV_ITEMS,
}: HeaderProps) {
  return (
    <header className="border-b border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
        <Link
          href="/"
          className="text-base font-semibold tracking-tight text-neutral-900 hover:text-neutral-700"
        >
          {siteName}
        </Link>

        <nav aria-label="Navegación principal" className="flex items-center gap-4 text-sm text-neutral-600 sm:gap-6">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-neutral-900"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}