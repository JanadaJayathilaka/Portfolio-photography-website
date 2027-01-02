"use client";

interface RangeFieldProps {
  readonly label: string;
  readonly value: number;
  readonly min: number;
  readonly max: number;
  readonly step: number;
  readonly formatValue?: (value: number) => string;
  readonly onChange: (value: number) => void;
}

export const RangeField = ({
  label,
  value,
  min,
  max,
  step,
  formatValue,
  onChange,
}: RangeFieldProps) => {
  return (
    <label className="block space-y-1.5">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-stone-700">{label}</span>
        <span className="text-xs text-stone-500 tabular-nums">
          {formatValue ? formatValue(value) : value}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full accent-stone-900"
      />
    </label>
  );
};

