"use client";

import { useRef, type ReactNode } from "react";
import { Button, type ButtonProps } from "./Button";

interface FileTriggerButtonProps
  extends Omit<ButtonProps, "onClick" | "children"> {
  readonly accept: string;
  readonly multiple?: boolean;
  readonly onFilesSelected: (files: FileList | null) => void;
  readonly children: ReactNode;
}

export function FileTriggerButton({
  accept,
  multiple = false,
  onFilesSelected,
  children,
  ...buttonProps
}: FileTriggerButtonProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        className="hidden"
        onChange={(e) => {
          onFilesSelected(e.target.files);
          e.target.value = "";
        }}
      />
      <Button {...buttonProps} onClick={() => inputRef.current?.click()}>
        {children}
      </Button>
    </>
  );
}

