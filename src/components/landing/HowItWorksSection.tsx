import { ArrowRight } from "lucide-react";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { WorkflowStepCard } from "./WorkflowStepCard";

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Pick a Template",
    description:
      "Preview all five original photography designs and clone your favorite into a dedicated local project.",
  },
  {
    step: "02",
    title: "Customize Visually",
    description:
      "Edit text, upload photos to your IndexedDB library, adjust fonts and colors, and reorder sections effortlessly.",
  },
  {
    step: "03",
    title: "Preview Live",
    description:
      "Inspect your finished portfolio across desktop, tablet, and mobile viewports with one click.",
  },
] as const;

export const HowItWorksSection = () => {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-16 border-t border-stone-200 px-6 py-20 lg:px-10"
    >
      <div className="mx-auto max-w-5xl text-center">
        <Eyebrow>Simple Workflow</Eyebrow>
        <h2 className="mt-1 font-sans text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
          From Template to Live Preview in Three Steps
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-8 text-left md:grid-cols-3">
          {WORKFLOW_STEPS.map((item) => (
            <WorkflowStepCard
              key={item.step}
              step={item.step}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>

        <div className="mt-12">
          <ButtonLink
            href="/templates"
            variant="primary"
            size="lg"
            radius="full"
            className="px-8 py-4 tracking-[0.18em] shadow-md"
          >
            Open Template Gallery
            <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
};
