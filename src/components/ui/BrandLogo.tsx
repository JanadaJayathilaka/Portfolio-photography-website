export const BRAND_ICON_URL =
  "https://ultimateretoucher.com/brand/ur-retouch-64.png";

interface BrandLogoProps {
  readonly size?: "sm" | "md";
  readonly className?: string;
}

export const BrandLogo = ({ size = "md", className = "" }: BrandLogoProps) => {
  const sizeClass = size === "sm" ? "h-6 w-6" : "h-8 w-8";

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={BRAND_ICON_URL}
      alt="ULTIMATE RETOUCHER logo"
      width={64}
      height={64}
      className={`${sizeClass} shrink-0 rounded-lg object-contain ${className}`}
    />
  );
};

