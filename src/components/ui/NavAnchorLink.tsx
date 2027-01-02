"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

interface NavAnchorLinkProps {
  readonly pathname?: string;
  readonly sectionId?: string;
  readonly className?: string;
  readonly children: ReactNode;
}

export const NavAnchorLink = ({
  pathname = "/",
  sectionId,
  className = "",
  children,
}: NavAnchorLinkProps) => {
  const currentPathname = usePathname();
  const href = sectionId
    ? `${pathname === "/" ? "" : pathname}/#${sectionId}`
    : pathname;

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (currentPathname !== pathname) return;

    if (!sectionId) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      window.history.replaceState(null, "", pathname);
      return;
    }

    const target = document.getElementById(sectionId);
    if (!target) return;

    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", href);
  };

  return (
    <Link href={href} onClick={handleClick} className={className}>
      {children}
    </Link>
  );
};
