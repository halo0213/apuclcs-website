import { useEffect, useState } from "react";

type InstagramWindow = Window & {
  instgrm?: { Embeds: { process: () => void } };
};

interface Props {
  // Shown until the backend returns the newest post (or if it can't).
  fallbackCode: string;
}

const API_BASE = (import.meta.env.VITE_API_URL || import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");

// Single Instagram post embed. Asks the backend for the account's newest post
// code (GET /api/social/instagram/latest) so it stays current on its own.
const InstagramEmbed = ({ fallbackCode }: Props) => {
  const [code, setCode] = useState(fallbackCode);

  useEffect(() => {
    if (!API_BASE) return;
    let cancelled = false;
    fetch(`${API_BASE}/api/social/instagram/latest`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data?.code) setCode(data.code);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://www.instagram.com/embed.js";
    script.async = true;
    document.body.appendChild(script);

    const timer = setTimeout(() => {
      (window as InstagramWindow).instgrm?.Embeds.process();
    }, 500);

    return () => {
      document.body.removeChild(script);
      clearTimeout(timer);
    };
  }, [code]);

  return (
    <div className="relative w-full h-full overflow-y-auto overflow-x-hidden">
      {/* key: embed.js replaces the blockquote with an iframe, so give React a
          fresh node to hand it whenever the code changes. */}
      <blockquote
        key={code}
        className="instagram-media"
        data-instgrm-permalink={`https://www.instagram.com/p/${code}/?utm_source=ig_embed&utm_campaign=loading`}
        data-instgrm-version="14"
        data-instgrm-captioned="true"
        style={{
          width: "100%",
          margin: 0,
          padding: 0,
          border: 0,
          backgroundColor: "transparent",
        }}
      />
    </div>
  );
};

export default InstagramEmbed;
