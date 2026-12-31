import Link from "next/link";
import { Aperture, ArrowRight } from "lucide-react";

export function SiteNavbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-stone-50/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link href="/" className="inline-flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-stone-900 text-white">
            <Aperture className="h-4 w-4" />
          </span>
          <span className="font-serif text-xl font-medium tracking-tight text-stone-900">
            Lumina
          </span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm text-stone-600 md:flex">
          <Link href="/templates" className="transition hover:text-stone-900">
            Templates
          </Link>
          <Link href="/#features" className="transition hover:text-stone-900">
            Features
          </Link>
          <Link href="/#how-it-works" className="transition hover:text-stone-900">
            How It Works
          </Link>
        </nav>

        <Link
          href="/templates"
          className="inline-flex items-center gap-2 rounded-full bg-stone-900 px-5 py-2 text-xs font-semibold tracking-wide text-white transition hover:bg-stone-800"
        >
          <span>Start Designing</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </header>
  );
}
