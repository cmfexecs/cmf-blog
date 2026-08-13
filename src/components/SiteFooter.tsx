export function SiteFooter() {
  return (
    <footer className="mt-auto w-full border-t border-border bg-black/60 py-8 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-6 px-4">
        <a
          href="https://www.instagram.com/chicanomusicfest"
          target="_blank"
          rel="noopener noreferrer"
          className="border border-teal px-6 py-2 font-heading text-xs uppercase tracking-widest text-teal shadow-[0_0_10px_rgba(78,191,150,0.2)] transition duration-300 hover:bg-teal hover:text-bg"
        >
          Instagram
        </a>
        <div className="font-heading text-center text-xs uppercase tracking-widest text-muted md:text-sm">
          &copy; 2026 Chicano Music Festival
        </div>
      </div>
    </footer>
  );
}
