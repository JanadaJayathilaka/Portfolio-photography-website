import type { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  readonly icon: LucideIcon;
  readonly title: string;
  readonly description: string;
}

export const FeatureCard = ({
  icon: Icon,
  title,
  description,
}: FeatureCardProps) => {
  return (
    <div className="rounded-2xl border border-stone-200/80 bg-stone-50/70 p-6">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-stone-900 text-white">
        <Icon className="h-4 w-4" />
      </div>
      <h3 className="mt-4 text-base font-semibold text-stone-900">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-stone-600">
        {description}
      </p>
    </div>
  );
};

