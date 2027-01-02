export type ImagePickerTab = "library" | "curated" | "url";

export const FOCAL_PRESETS: readonly { label: string; value: string }[] = [
  { label: "Top", value: "50% 15%" },
  { label: "Center", value: "50% 50%" },
  { label: "Bottom", value: "50% 85%" },
  { label: "Left", value: "20% 50%" },
  { label: "Right", value: "80% 50%" },
];

export const CURATED_STOCK: readonly {
  label: string;
  url: string;
  alt: string;
}[] = [
  {
    label: "Vineyard Wedding",
    url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=85",
    alt: "Wedding couple in vineyard",
  },
  {
    label: "Alpine Peaks",
    url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=85",
    alt: "Dramatic alpine mountain peaks",
  },
  {
    label: "Studio Portrait",
    url: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=1400&q=85",
    alt: "Minimalist studio portrait",
  },
  {
    label: "Editorial Fashion",
    url: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1400&q=85",
    alt: "Editorial fashion lookbook",
  },
  {
    label: "Golden Family",
    url: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1400&q=85",
    alt: "Sunlit family lifestyle portrait",
  },
  {
    label: "Mirror Lake",
    url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1400&q=85",
    alt: "Reflection lake in mountains",
  },
];

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

