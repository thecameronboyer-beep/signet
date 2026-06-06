type SignetNavActiveItem = "signet" | "quill" | "journal";

interface SignetNavProps {
  activeItem: SignetNavActiveItem;
  onSignetClick?: () => void;
  variant?: "frame" | "standalone";
}

const itemClass = (item: SignetNavActiveItem, activeItem: SignetNavActiveItem) =>
  item === activeItem ? "signet-nav-item active" : "signet-nav-item";

export function SignetNav({ activeItem, onSignetClick, variant = "standalone" }: SignetNavProps) {
  const navClassName = `signet-nav signet-nav--${variant}`;
  const signetClassName = `signet-nav-item signet-nav-seal ${activeItem === "signet" ? "active" : ""}`;
  const signetLabel = "Open Signet And Seal";

  return (
    <nav className={navClassName} aria-label="Signet And Seal navigation">
      {onSignetClick ? (
        <button className={signetClassName} type="button" onClick={onSignetClick} aria-label={signetLabel}>
          <span className="signet-nav-seal-mark" aria-hidden="true">
            S
          </span>
        </button>
      ) : (
        <a className={signetClassName} href="./" aria-label={signetLabel} aria-current={activeItem === "signet" ? "page" : undefined}>
          <span className="signet-nav-seal-mark" aria-hidden="true">
            S
          </span>
        </a>
      )}
      <a className={itemClass("quill", activeItem)} href="./quill.html" aria-current={activeItem === "quill" ? "page" : undefined}>
        Quill
      </a>
      <a
        className={itemClass("journal", activeItem)}
        href="./journal-lab.html?tool=compilation"
        aria-current={activeItem === "journal" ? "page" : undefined}
      >
        Journal
      </a>
    </nav>
  );
}
