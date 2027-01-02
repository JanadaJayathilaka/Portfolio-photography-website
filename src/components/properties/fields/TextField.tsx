"use client";

interface TextFieldProps {
  readonly label: string;
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly placeholder?: string;
  readonly type?: "text" | "email" | "url";
}

export const TextField = ({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: TextFieldProps) => {
  return (
    <label className="block space-y-1">
      <span className="text-xs font-medium text-stone-700">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-md border border-stone-200 bg-white px-2.5 py-1.5 text-sm text-stone-900 shadow-2xs transition focus:border-stone-900 focus:outline-none"
      />
    </label>
  );
};

