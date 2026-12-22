import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sobre mí',
  description: 'Mauricio Lores, desarrollador web full stack.',
};

const LINKS = [
  { label: 'GitHub', detail: 'maurolores92', href: 'https://github.com/maurolores92' },
  {
    label: 'LinkedIn',
    detail: 'mauriciolores',
    href: 'https://www.linkedin.com/in/mauriciolores/',
  },
  {
    label: 'Email',
    detail: 'mauricioloresdev@gmail.com',
    href: 'mailto:mauricioloresdev@gmail.com',
  },
  { label: 'WhatsApp', detail: '+54 11 2688-2173', href: 'https://wa.me/541126882173' },
  {
    label: 'Instagram',
    detail: 'mlores.dev',
    href: 'https://www.instagram.com/mlores.dev/',
  },
  {
    label: 'Facebook',
    detail: 'mauricio.lores',
    href: 'https://www.facebook.com/mauricio.lores',
  },
];

export default function AboutPage() {
  return (
    <div className="grid gap-12 py-8 lg:grid-cols-2 lg:gap-16 lg:py-16">
      <div className="space-y-6">
        <h1 className="font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
          Hola, soy Mauricio Lores
        </h1>
        <div className="max-w-[60ch] space-y-4 text-lg text-muted">
          <p>
            Soy desarrollador web freelance, especializado en soluciones full stack
            modernas y escalables con JavaScript, TypeScript y React.
          </p>
          <p>
            Trabajo tanto en frontend como en backend para crear productos accesibles y
            funcionales que se adaptan a las necesidades de cada cliente.
          </p>
        </div>
      </div>

      <section aria-labelledby="contact-title" className="rounded-xl bg-sheet p-6 sm:p-8">
        <h2 id="contact-title" className="pb-3 font-serif text-2xl font-semibold">
          Hablemos
        </h2>
        <ul className="divide-y divide-rule">
          {LINKS.map(({ label, detail, href }) => (
            <li key={label}>
              <a
                href={href}
                className="group flex flex-wrap justify-between gap-x-4 py-3.5 transition-colors hover:text-pen"
              >
                <span className="font-semibold">{label}</span>
                <span className="text-muted group-hover:text-pen">{detail}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
