"use client";

import { Monitor, Smartphone, Tablet } from "lucide-react";
import type { DeviceViewport } from "@/types";
import { SelectablePill } from "@/components/ui";

interface DeviceSwitcherProps {
  readonly value: DeviceViewport;
  readonly onChange: (device: DeviceViewport) => void;
}

const DEVICES: readonly {
  readonly id: DeviceViewport;
  readonly label: string;
  readonly icon: typeof Monitor;
}[] = [
  { id: "desktop", label: "Desktop", icon: Monitor },
  { id: "tablet", label: "Tablet", icon: Tablet },
  { id: "mobile", label: "Mobile", icon: Smartphone },
];

export const DeviceSwitcher = ({ value, onChange }: DeviceSwitcherProps) => {
  return (
    <div
      className="inline-flex items-center rounded-lg border border-stone-200 bg-stone-100 p-0.5"
      role="group"
      aria-label="Preview device viewport"
    >
      {DEVICES.map((item) => {
        const Icon = item.icon;
        return (
          <SelectablePill
            key={item.id}
            variant="subtle"
            active={value === item.id}
            onClick={() => onChange(item.id)}
            title={`${item.label} view`}
          >
            <Icon className="h-3.5 w-3.5" />
            <span className="hidden xl:inline">{item.label}</span>
          </SelectablePill>
        );
      })}
    </div>
  );
};
