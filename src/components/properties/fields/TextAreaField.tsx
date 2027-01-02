"use client";

interface TextAreaFieldProps {
  readonly label: string;
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly rows?: number;
  readonly placeholder?: string;
}

export const TextAreaField = ({
  label,
  value,
  onChange,
  rows = 3,
  placeholder,
}: TextAreaFieldProps) => {
  return (
    <label className="block space-y-1">
      <span className="text-xs font-medium text-stone-700">{label}</span>
      <textarea
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full resize-y rounded-md border border-stone-200 bg-white px-2.5 py-1.5 text-sm text-stone-900 shadow-2xs transition focus:border-stone-900 focus:outline-none"
      />
    </label>
  );
};

