interface ColorSwatchGroupProps {
  readonly colors: readonly string[];
  readonly sizeClass?: string;
}

export const ColorSwatchGroup = ({
  colors,
  sizeClass = "h-4 w-4",
}: ColorSwatchGroupProps) => {
  return (
    <div className="flex items-center gap-1.5">
      {colors.map((hex, index) => (
        <span
          key={`${hex}-${index}`}
          className={`${sizeClass} rounded-full border border-black/15`}
          style={{ backgroundColor: hex }}
          title={hex}
        />
      ))}
    </div>
  );
};

