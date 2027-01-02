"use client";

interface ColorFieldProps {
  readonly label: string;
  readonly value: string;
  readonly onChange: (value: string) => void;
}

export const ColorField = ({ label, value, onChange }: ColorFieldProps) => {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-xs font-medium text-stone-700">{label}</span>
      <div className="flex items-center gap-2">
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-label={label}
          className="h-7 w-7 cursor-pointer rounded border border-stone-200 bg-transparent p-0.5"
        />
        <input
          type="text"
          value={value.toUpperCase()}
          onChange={(e) => {
            const v = e.target.value.trim();
            if (/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(v)) {
              onChange(v);
            }
          }}
          className="w-20 rounded border border-stone-200 px-2 py-1 font-mono text-xs text-stone-700"
        />
      </div>
    </div>
  );
};

