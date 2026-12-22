import Image from 'next/image';
import Link from 'next/link';
import icon from '@/app/icon.svg';
import { SITE } from '@/lib/site';

const NAV_LINK = 'rounded-md px-3 py-2 text-muted transition-colors hover:text-ink';

export function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
      <Link href="/" className="flex items-center gap-2.5 font-semibold">
        <Image src={icon} alt="" width={28} height={28} unoptimized />
        {SITE.name}
      </Link>
      <nav className="-mr-3 flex text-sm font-medium" aria-label="Principal">
        <Link href="/about" className={NAV_LINK}>
          Sobre mí
        </Link>
        <a href={SITE.repository} className={NAV_LINK}>
          GitHub
        </a>
      </nav>
    </header>
  );
}
