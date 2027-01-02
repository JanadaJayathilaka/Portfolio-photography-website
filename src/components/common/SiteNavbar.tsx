import Link from "next/link";
import { Aperture, ArrowRight } from "lucide-react";
import { ButtonLink, NavAnchorLink } from "@/components/ui";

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
          <NavAnchorLink
            sectionId="features"
            className="transition hover:text-stone-900"
          >
            Features
          </NavAnchorLink>
          <NavAnchorLink
            sectionId="how-it-works"
            className="transition hover:text-stone-900"
          >
            How It Works
          </NavAnchorLink>
        </nav>

        <ButtonLink
          href="/templates"
          variant="primary"
          size="md"
          radius="full"
          className="gap-2 px-5 tracking-wide"
        >
          <span>Start Designing</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </ButtonLink>
      </div>
    </header>
  );
}
