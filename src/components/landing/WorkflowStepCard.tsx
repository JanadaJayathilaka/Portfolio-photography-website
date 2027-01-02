interface WorkflowStepCardProps {
  readonly step: string;
  readonly title: string;
  readonly description: string;
}

export const WorkflowStepCard = ({
  step,
  title,
  description,
}: WorkflowStepCardProps) => {
  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-6">
      <span className="font-sans text-3xl font-semibold tracking-tight text-stone-300">
        {step}
      </span>
      <h3 className="mt-3 text-base font-semibold text-stone-900">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-stone-600">
        {description}
      </p>
    </div>
  );
};

