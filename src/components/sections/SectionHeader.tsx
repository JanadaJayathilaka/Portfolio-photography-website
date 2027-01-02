import { Eyebrow } from "@/components/ui";

interface SectionHeaderProps {
  readonly eyebrow?: string;
  readonly title: string;
  readonly subtitle?: string;
  readonly centered?: boolean;
  readonly titleClassName?: string;
}

export const SectionHeader = ({
  eyebrow,
  title,
  subtitle,
  centered = false,
  titleClassName = "text-3xl leading-tight font-normal @md:text-4xl",
}: SectionHeaderProps) => {
  return (
    <div
      className={`space-y-3 ${
        centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"
      }`}
    >
      {eyebrow && <Eyebrow themed>{eyebrow}</Eyebrow>}
      <h2 className={`website-heading ${titleClassName}`}>{title}</h2>
      {subtitle && (
        <p className="website-muted text-sm leading-relaxed @md:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
};
