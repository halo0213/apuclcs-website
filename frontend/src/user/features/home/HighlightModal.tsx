import { useEffect } from "react";

export type HighlightLink = {
  label: string;
  href: string;
  // "primary" = filled red (e.g. the sign-up form), otherwise outlined.
  primary?: boolean;
};

export type HighlightItem = {
  src: string;
  title?: string;
  date?: string;
  description?: string;
  links?: HighlightLink[];
};

interface Props {
  item: HighlightItem;
  onClose: () => void;
}

const RED = "#911E16";
const sansFont = { fontFamily: "Quicksand, sans-serif" } as const;

// Popup for one 活动热点 photo: the whole photo (uncropped) next to its title,
// description and link buttons (IG, Google Form, ...). Closes on Esc, the X,
// or a click on the dark backdrop.
const HighlightModal = ({ item, onClose }: Props) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    // Stop the page behind from scrolling while the popup is open.
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return (
    <div className="hl-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label={item.title}>
      <style>{`
        .hl-modal-backdrop {
          position: fixed;
          inset: 0;
          z-index: 1000;
          background: rgba(0, 0, 0, 0.75);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          animation: hl-fade 0.25s ease;
        }
        .hl-modal {
          position: relative;
          display: flex;
          width: min(1100px, 100%);
          max-height: calc(100dvh - 48px);
          background: #fff;
          border-radius: 14px;
          overflow: hidden;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
          animation: hl-pop 0.3s cubic-bezier(0.2, 0.9, 0.3, 1.2);
        }
        .hl-modal-photo {
          flex: 3 1 0;
          min-width: 0;
          background: #111;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .hl-modal-photo img {
          max-width: 100%;
          max-height: calc(100dvh - 48px);
          object-fit: contain;
          display: block;
        }
        .hl-modal-info {
          flex: 2 1 0;
          min-width: 0;
          padding: 32px 28px;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .hl-modal-title {
          margin: 0;
          font-family: MaShanZheng, cursive;
          font-weight: 400;
          font-size: 2rem;
          line-height: 1.2;
          color: #292524;
        }
        .hl-modal-date { color: #888; font-size: 13px; }
        .hl-modal-desc {
          margin: 0;
          color: #444;
          font-size: 15px;
          line-height: 1.7;
          white-space: pre-line;
        }
        .hl-modal-links {
          margin-top: auto;
          padding-top: 8px;
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }
        .hl-modal-btn {
          flex: 1 1 140px;
          text-align: center;
          padding: 11px 16px;
          border-radius: 10px;
          border: 1.5px solid ${RED};
          color: ${RED};
          background: #fff;
          font-weight: 600;
          font-size: 14px;
          text-decoration: none;
          transition: transform 0.15s ease, background 0.15s ease;
        }
        .hl-modal-btn:hover { transform: translateY(-1px); background: #fbf3f2; }
        .hl-modal-btn.primary { background: ${RED}; color: #F1DEC5; }
        .hl-modal-btn.primary:hover { background: #7a1912; }
        .hl-modal-close {
          position: absolute;
          top: 12px;
          right: 12px;
          z-index: 1;
          width: 36px;
          height: 36px;
          border: none;
          border-radius: 50%;
          background: rgba(0, 0, 0, 0.55);
          color: #fff;
          font-size: 22px;
          line-height: 1;
          cursor: pointer;
        }
        .hl-modal-close:hover { background: rgba(0, 0, 0, 0.75); }

        /* Phones: photo on top, info scrolls underneath. */
        @media (max-width: 640px) {
          .hl-modal-backdrop { padding: 12px; }
          .hl-modal {
            flex-direction: column;
            max-height: calc(100dvh - 24px);
            overflow-y: auto;
          }
          .hl-modal-photo { flex: none; }
          .hl-modal-photo img { max-height: 55dvh; }
          .hl-modal-info { flex: none; overflow: visible; padding: 20px 18px 24px; }
          .hl-modal-title { font-size: 1.6rem; }
        }

        @keyframes hl-fade { from { opacity: 0; } }
        @keyframes hl-pop { from { opacity: 0; transform: scale(0.94); } }
        @media (prefers-reduced-motion: reduce) {
          .hl-modal-backdrop, .hl-modal { animation: none; }
        }
      `}</style>

      <div className="hl-modal" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="hl-modal-close" onClick={onClose} aria-label="关闭 Close">
          ×
        </button>

        <div className="hl-modal-photo">
          <img src={item.src} alt={item.title ?? ""} />
        </div>

        <div className="hl-modal-info" style={sansFont}>
          {item.title && <h3 className="hl-modal-title">{item.title}</h3>}
          {item.date && <div className="hl-modal-date">{item.date}</div>}
          {item.description && <p className="hl-modal-desc">{item.description}</p>}

          {item.links && item.links.length > 0 && (
            <div className="hl-modal-links">
              {item.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className={link.primary ? "hl-modal-btn primary" : "hl-modal-btn"}
                >
                  {link.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HighlightModal;
