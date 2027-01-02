"use client";

import { ModalShell } from "@/components/common/ModalShell";
import { Button } from "@/components/ui";

interface ResetConfirmModalProps {
  readonly isOpen: boolean;
  readonly onCancel: () => void;
  readonly onConfirm: () => void;
}

export const ResetConfirmModal = ({
  isOpen,
  onCancel,
  onConfirm,
}: ResetConfirmModalProps) => {
  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onCancel}
      ariaLabel="Reset to template defaults"
      panelClassName="w-full max-w-sm rounded-xl bg-white p-6 shadow-xl"
    >
      <h3 className="text-base font-semibold text-stone-900">
        Reset to template defaults?
      </h3>
      <p className="mt-2 text-xs leading-relaxed text-stone-600">
        This will restore all sections, text, and theme colors back to the
        original template configuration. You can still press Undo immediately
        afterward if you change your mind.
      </p>
      <div className="mt-5 flex justify-end gap-2">
        <Button variant="secondary" size="md" className="px-3.5 font-medium" onClick={onCancel}>
          Cancel
        </Button>
        <Button variant="danger" size="md" className="px-3.5" onClick={onConfirm}>
          Reset Project
        </Button>
      </div>
    </ModalShell>
  );
};
