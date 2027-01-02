import { Info } from "lucide-react";

export function LocalStorageNotice() {
  return (
    <div className="border-t border-stone-200 bg-white p-3">
      <div className="flex items-start gap-2 rounded-lg bg-stone-50 p-2.5 text-[11px] leading-relaxed text-stone-500">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-stone-400" />
        <span>
          Projects are stored locally in this browser. Use{" "}
          <strong className="font-medium text-stone-700">Export</strong> to back
          up your work.
        </span>
      </div>
    </div>
  );
}

