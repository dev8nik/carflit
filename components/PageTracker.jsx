"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { trackPage, retitleLast } from "@/lib/tracker";

/** Remembers which pages of the site the visitor opens (see lib/tracker.js). */
export default function PageTracker() {
  const path = usePathname();
  useEffect(() => {
    const url = path + window.location.search;
    trackPage(url, document.title);
    const t = setTimeout(() => retitleLast(url, document.title), 600);
    return () => clearTimeout(t);
  }, [path]);
  return null;
}
