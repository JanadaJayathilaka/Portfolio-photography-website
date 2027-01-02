"use client";

import type { ReactNode } from "react";

interface ModalShellProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly ariaLabel?: string;
  readonly panelClassName?: string;
  readonly backdropClassName?: string;
  readonly children: ReactNode;
}

export const ModalShell = ({
  isOpen,
  onClose,
  ariaLabel,
  panelClassName = "w-full max-w-md rounded-xl bg-white p-6 shadow-xl",
  backdropClassName = "bg-black/50 p-4",
  children,
}: ModalShellProps) => {
  if (!isOpen) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center backdrop-blur-xs ${backdropClassName}`}
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
      onClick={onClose}
    >
      <div className={panelClassName} onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>
  );
};

