import { useEffect, useRef, useState } from "react";

interface Props {
  page: string;
  className?: string;
}

// Facebook's Page plugin (timeline tab) always shows the page's newest posts.
// It only accepts a fixed pixel width/height (width 180–500), so measure the
// box it sits in and rebuild the URL when that changes.
const FacebookPageEmbed = ({ page, className = "" }: Props) => {
  const boxRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    let timer: ReturnType<typeof setTimeout>;
    const measure = () => {
      const w = Math.round(Math.min(500, Math.max(180, el.clientWidth)));
      const h = Math.round(Math.max(200, el.clientHeight));
      setSize((prev) => (prev && prev.w === w && prev.h === h ? prev : { w, h }));
    };
    measure();
    // Debounced so dragging the window doesn't reload the iframe constantly.
    const ro = new ResizeObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(measure, 300);
    });
    ro.observe(el);
    return () => {
      ro.disconnect();
      clearTimeout(timer);
    };
  }, []);

  const src =
    size &&
    `https://www.facebook.com/plugins/page.php?href=${encodeURIComponent(page)}` +
      `&tabs=timeline&width=${size.w}&height=${size.h}` +
      `&small_header=true&adapt_container_width=true&hide_cover=false&show_facepile=false`;

  return (
    <div ref={boxRef} className={`flex justify-center overflow-hidden bg-white ${className}`}>
      {src && (
        <iframe
          key={src}
          src={src}
          title="Facebook"
          width={size.w}
          height={size.h}
          className="border-none overflow-hidden"
          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
          allowFullScreen
        />
      )}
    </div>
  );
};

export default FacebookPageEmbed;
