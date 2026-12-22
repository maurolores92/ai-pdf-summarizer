import { SITE } from '@/lib/site';

export function SiteFooter() {
  return (
    <footer className="mx-auto w-full max-w-7xl px-4 py-6 text-sm text-muted sm:px-6">
      Hecho por {SITE.author}. Código abierto con licencia MIT.
    </footer>
  );
}
