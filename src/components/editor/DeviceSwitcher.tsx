"use client";

import { Monitor, Smartphone, Tablet } from "lucide-react";
import type { DeviceViewport } from "@/types";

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

export function DeviceSwitcher({ value, onChange }: DeviceSwitcherProps) {
  return (
    <div
      className="inline-flex items-center rounded-lg border border-stone-200 bg-stone-100 p-0.5"
      role="group"
      aria-label="Preview device viewport"
    >
      {DEVICES.map((item) => {
        const Icon = item.icon;
        const active = value === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onChange(item.id)}
            aria-pressed={active}
            title={`${item.label} view`}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition ${
              active
                ? "bg-white text-stone-900 shadow-2xs"
                : "text-stone-500 hover:text-stone-900"
            }`}
          >
            <Icon className="h-3.5 w-3.5" />
            <span className="hidden xl:inline">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}
