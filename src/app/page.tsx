import Link from "next/link";
import {
  ArrowRight,
  HardDrive,
  Image as ImageIcon,
  Layers,
  MonitorSmartphone,
  Palette,
  Sparkles,
  Undo2,
} from "lucide-react";
import { templateRegistry } from "@/lib/templates/templateRegistry";
import { SiteNavbar } from "@/components/common/SiteNavbar";
import { RecentProjectsStrip } from "@/components/landing/RecentProjectsStrip";

const FEATURES = [
  {
    icon: Layers,
    title: "Structured Section Editing",
    description:
      "Select, reorder with drag-and-drop, show or hide, and add hero, gallery, about, services, testimonials, and contact sections.",
  },
  {
    icon: Palette,
    title: "Instant Live Theme Controls",
    description:
      "Switch editorial serif and sans-serif Google Fonts, custom brand color palettes, and corner geometry with real-time preview.",
  },
  {
    icon: ImageIcon,
    title: "Dedicated Photo Library",
    description:
      "Upload high-resolution photos straight to your browser's IndexedDB, reuse them across sections, and fine-tune focal framing.",
  },
  {
    icon: MonitorSmartphone,
    title: "Desktop, Tablet & Mobile",
    description:
      "Inspect responsive photography grids across device viewports using the exact same rendering engine in editor and preview modes.",
  },
  {
    icon: Undo2,
    title: "Undo, Redo & Safe Reset",
    description:
      "Experiment freely with grouped undo/redo history and one-click reset back to your template's original defaults.",
  },
  {
    icon: HardDrive,
    title: "No Account Required",
    description:
      "Start designing immediately. Changes auto-save locally in your browser with portable JSON export and import backups.",
  },
] as const;

export default function LandingPage() {
  const templates = templateRegistry.getAll();

  return (
    <div className="flex min-h-screen flex-col bg-stone-50 text-stone-900">
      <SiteNavbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden px-6 pt-16 pb-20 lg:px-10 lg:pt-24 lg:pb-28">
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-6">
                <span className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-stone-600 uppercase shadow-2xs">
                  <Sparkles className="h-3.5 w-3.5 text-amber-700" />
                  Guest-Based · Zero Sign-Up Required
                </span>
                <h1 className="font-serif text-5xl leading-[1.06] font-normal tracking-tight text-stone-900 sm:text-6xl">
                  Photography Websites Crafted for Visual Storytellers
                </h1>
                <p className="max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg">
                  Choose from five distinct photography templates, customize
                  every gallery, font, and color visually, and preview your
                  portfolio live across desktop, tablet, and mobile.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    href="/templates"
                    className="inline-flex items-center gap-2.5 rounded-full bg-stone-900 px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-white uppercase shadow-md transition hover:bg-stone-800"
                  >
                    Browse Five Templates
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href="#how-it-works"
                    className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-stone-800 uppercase transition hover:border-stone-900"
                  >
                    How It Works
                  </a>
                </div>
              </div>

              {/* Editorial Collage Preview */}
              <div className="lg:col-span-6">
                <div className="grid grid-cols-12 gap-3 sm:gap-4">
                  <div className="col-span-7 overflow-hidden rounded-2xl bg-stone-200 shadow-xl">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={templates[0].previewImage}
                      alt="Elegant Wedding photography template"
                      className="aspect-[4/5] h-full w-full object-cover"
                    />
                  </div>
                  <div className="col-span-5 flex flex-col gap-3 sm:gap-4">
                    <div className="overflow-hidden rounded-2xl bg-stone-900 shadow-lg">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={templates[1].previewImage}
                        alt="Cinematic Portfolio photography template"
                        className="aspect-[4/3] h-full w-full object-cover"
                      />
                    </div>
                    <div className="overflow-hidden rounded-2xl bg-stone-200 shadow-lg">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={templates[3].previewImage}
                        alt="Luxury Editorial photography template"
                        className="aspect-[4/4] h-full w-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Returning Guest Projects (Client-Side from LocalStorage) */}
        <RecentProjectsStrip />

        {/* Template Showcase Strip */}
        <section className="px-6 py-20 lg:px-10">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.22em] text-stone-500 uppercase">
                  Curated Collection
                </p>
                <h2 className="mt-1 font-serif text-3xl font-normal text-stone-900 sm:text-4xl">
                  Five Distinct Photography Aesthetics
                </h2>
              </div>
              <Link
                href="/templates"
                className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-stone-900 uppercase hover:underline"
              >
                Explore All Templates
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {templates.map((tpl) => (
                <Link
                  key={tpl.id}
                  href="/templates"
                  className="group overflow-hidden rounded-xl border border-stone-200 bg-white transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="aspect-[3/4] w-full overflow-hidden bg-stone-200">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={tpl.previewImage}
                      alt={tpl.name}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-serif text-base text-stone-900">
                        {tpl.name}
                      </h3>
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: tpl.badgeColor }}
                      />
                    </div>
                    <p className="mt-0.5 text-[11px] text-stone-500">
                      {tpl.audience}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="border-t border-stone-200 bg-white px-6 py-20 lg:px-10">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-stone-500 uppercase">
                Built for Photographers
              </p>
              <h2 className="mt-1 font-serif text-3xl font-normal text-stone-900 sm:text-4xl">
                Every Tool You Need, Without the Clutter
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map((feat) => {
                const Icon = feat.icon;
                return (
                  <div
                    key={feat.title}
                    className="rounded-2xl border border-stone-200/80 bg-stone-50/70 p-6"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-stone-900 text-white">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-stone-900">
                      {feat.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-stone-600">
                      {feat.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="border-t border-stone-200 px-6 py-20 lg:px-10">
          <div className="mx-auto max-w-5xl text-center">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-stone-500 uppercase">
              Simple Workflow
            </p>
            <h2 className="mt-1 font-serif text-3xl font-normal text-stone-900 sm:text-4xl">
              From Template to Live Preview in Three Steps
            </h2>

            <div className="mt-12 grid grid-cols-1 gap-8 text-left md:grid-cols-3">
              {[
                {
                  step: "01",
                  title: "Pick a Template",
                  desc: "Preview all five original photography designs and clone your favorite into a dedicated local project.",
                },
                {
                  step: "02",
                  title: "Customize Visually",
                  desc: "Edit text, upload photos to your IndexedDB library, adjust fonts and colors, and reorder sections effortlessly.",
                },
                {
                  step: "03",
                  title: "Preview & Back Up",
                  desc: "Inspect your portfolio across desktop, tablet, and mobile viewports and export JSON backups anytime.",
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-stone-200 bg-white p-6"
                >
                  <span className="font-serif text-3xl text-stone-300">
                    {item.step}
                  </span>
                  <h3 className="mt-3 text-base font-semibold text-stone-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-12">
              <Link
                href="/templates"
                className="inline-flex items-center gap-2 rounded-full bg-stone-900 px-8 py-4 text-xs font-semibold tracking-[0.18em] text-white uppercase shadow-md transition hover:bg-stone-800"
              >
                Open Template Gallery
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-stone-200 bg-white px-6 py-8 text-center text-xs text-stone-500">
        Lumina Photography Website Builder · Browser-local preview MVP · Projects
        are saved in your current browser&apos;s storage.
      </footer>
    </div>
  );
}
