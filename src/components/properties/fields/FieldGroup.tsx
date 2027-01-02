"use client";

import type { ReactNode } from "react";

interface FieldGroupProps {
  readonly title: string;
  readonly children: ReactNode;
}

export const FieldGroup = ({ title, children }: FieldGroupProps) => {
  return (
    <div className="space-y-3 border-b border-stone-200 pb-5 last:border-b-0">
      <h4 className="text-[11px] font-semibold tracking-[0.14em] text-stone-500 uppercase">
        {title}
      </h4>
      <div className="space-y-3">{children}</div>
    </div>
  );
};

