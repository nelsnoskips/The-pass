import Link from "next/link";

/* The Madison 4 frame for the few standalone pages: booking and legal.
   The homepage carries its own markup in app/m4-home.html. */

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-6 px-5 py-6 sm:px-8">
        <Link href="/">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/m4/logo-reversed.svg" alt="Madison 4, home" width={150} height={26} />
        </Link>
        <Link href="/" className="text-[14px] text-[#F7F6F2]/75 transition-colors hover:text-[#F7F6F2]">
          Back to the site
        </Link>
      </div>
    </header>
  );
}

export function SiteFooter() {
  const link = "text-[13px] text-[#F7F6F2]/70 transition-colors hover:text-[#F7F6F2]";
  return (
    <footer className="bg-[#0E1014] px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-8 gap-y-4">
        <p className="text-[13px] text-[#F7F6F2]/70">© {new Date().getFullYear()} Madison Four</p>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-3">
          <a href="mailto:hello@madisonfour.com" className={link}>hello@madisonfour.com</a>
          <Link href="/privacy" className={link}>Privacy</Link>
          <Link href="/terms" className={link}>Terms</Link>
        </nav>
      </div>
    </footer>
  );
}
