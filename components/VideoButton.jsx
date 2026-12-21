"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import Icon from "./Icon";
import { SITE } from "@/lib/site";

/** "Watch Video" when a YouTube ID is set in lib/site.js, otherwise a link to the process page. */
export default function VideoButton() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const esc = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  if (!SITE.youtubeId) {
    return (
      <Link href="/our-process" className="vbtn">
        <span className="vbtn__ring"><Icon name="play" size={18} /></span> See How It Works
      </Link>
    );
  }
  return (
    <>
      <button type="button" className="vbtn" onClick={() => setOpen(true)}>
        <span className="vbtn__ring"><Icon name="play" size={18} /></span> Watch Video
      </button>
      {open && (
        <div className="modal" role="dialog" aria-modal="true" aria-label="Video" onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}>
          <div className="modal__video">
            <button className="modal__x" onClick={() => setOpen(false)} aria-label="Close"><Icon name="x" /></button>
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${SITE.youtubeId}?autoplay=1&rel=0`}
              title="Cloud Movers video"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </>
  );
}
