import type { ReactNode } from "react";

interface EyebrowProps {
  readonly children: ReactNode;
  readonly themed?: boolean;
  readonly className?: string;
}

export const Eyebrow = ({
  children,
  themed = false,
  className = "",
}: EyebrowProps) => {
  return (
    <p
      className={`text-[11px] font-semibold uppercase ${
        themed
          ? "tracking-[0.24em]"
          : "tracking-[0.22em] text-stone-500"
      } ${className}`}
      style={themed ? { color: "var(--theme-accent)" } : undefined}
    >
      {children}
    </p>
  );
};

