import Image from "next/image";
import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 bg-black/60 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-2 py-0">
        <Link href="/" className="group flex items-center gap-2">
          <Image
            src="/cmf-logo.jpeg"
            alt="Chicano Music Festival logo"
            width={84}
            height={84}
            className="h-[84px] w-[84px] rounded-full object-contain"
            priority
          />
          <div>
            <p className="font-heading text-lg uppercase leading-tight tracking-tighter text-fg">
              Chicano Music Festival
            </p>
            <p className="font-heading text-[10px] uppercase tracking-[1px] text-gold">
              Updates
            </p>
          </div>
        </Link>
        <nav className="font-heading flex items-center gap-4 text-sm uppercase tracking-[1.4px] text-fg">
          <Link href="/" className="hover:text-gold transition-colors">
            Updates
          </Link>
          <a
            href="https://chicanomusicfestival.com/about.html"
            className="hover:text-gold transition-colors"
          >
            Main Site
          </a>
        </nav>
      </div>
    </header>
  );
}
