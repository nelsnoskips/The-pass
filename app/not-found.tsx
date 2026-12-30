import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#0E1014] px-6 text-center">
      <p className="text-[11px] uppercase tracking-[0.3em] text-[#8295FF]">404</p>
      <h1 className="font-display mt-6 max-w-[520px] text-[34px] leading-[1.1] text-[#F7F6F2] sm:text-[44px]">
        This page isn&rsquo;t here.
      </h1>
      <p className="mt-4 max-w-[420px] text-[15px] leading-relaxed text-[#F7F6F2]/60">
        The page you&rsquo;re looking for doesn&rsquo;t exist or has moved.
      </p>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/"
          className="bg-[#F7F6F2] px-6 py-3 text-[12px] uppercase tracking-[0.18em] text-[#0E1014] transition-opacity hover:opacity-85"
        >
          Back to the homepage
        </Link>
      </div>
    </div>
  );
}
