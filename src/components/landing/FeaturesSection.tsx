import {
  HardDrive,
  Image as ImageIcon,
  Layers,
  MonitorSmartphone,
  Palette,
  Undo2,
} from "lucide-react";
import { Eyebrow } from "@/components/ui";
import { FeatureCard } from "./FeatureCard";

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
      "Start designing immediately. Changes auto-save locally in your browser so you can pick up right where you left off.",
  },
] as const;

export const FeaturesSection = () => {
  return (
    <section
      id="features"
      className="scroll-mt-16 border-t border-stone-200 bg-white px-6 py-20 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <Eyebrow>Built for Photographers</Eyebrow>
          <h2 className="mt-1 font-sans text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
            Every Tool You Need, Without the Clutter
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feat) => (
            <FeatureCard
              key={feat.title}
              icon={feat.icon}
              title={feat.title}
              description={feat.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
