interface PortfolioFooterProps {
  readonly brandName: string;
}

export const PortfolioFooter = ({ brandName }: PortfolioFooterProps) => {
  return (
    <footer className="border-t border-current/10 px-6 py-10 @md:px-12 @lg:px-16">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-center @sm:flex-row @sm:text-left">
        <span className="website-heading text-sm">{brandName}</span>
        <span className="website-muted text-xs">
          © {new Date().getFullYear()} All rights reserved · Built with Lumina
        </span>
      </div>
    </footer>
  );
};

