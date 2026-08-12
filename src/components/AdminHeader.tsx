import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  title: string;
  subtitle?: string;
  children?: ReactNode;
};

export function AdminHeader({ title, subtitle, children }: Props) {
  return (
    <header className="sticky top-0 z-10 bg-black/60 backdrop-blur-sm">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-2 py-0">
        <Link href="/admin" className="flex items-center gap-2">
          <Image
            src="/cmf-logo.jpeg"
            alt="Chicano Music Festival logo"
            width={84}
            height={84}
            className="h-[84px] w-[84px] rounded-full object-contain"
          />
          <div>
            <p className="text-glow font-heading text-lg uppercase tracking-[0.3em]">
              {title}
            </p>
            {subtitle && (
              <p className="font-heading text-xs uppercase tracking-widest text-muted">
                {subtitle}
              </p>
            )}
          </div>
        </Link>
        <div className="font-heading flex items-center gap-3">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded border border-border px-3 py-1.5 text-xs uppercase tracking-widest text-muted transition-colors hover:border-gold hover:text-gold"
          >
            Blog
          </a>
          {children}
        </div>
      </div>
    </header>
  );
}
