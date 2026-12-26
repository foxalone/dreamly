"use client";

import { useEffect } from "react";

const adSenseUrl = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2484539106050736";

export default function AdSenseLoader() {
  useEffect(() => {
    if (document.getElementById("adsense-loader")) return;
    const script = document.createElement("script");
    script.id = "adsense-loader";
    script.async = true;
    script.crossOrigin = "anonymous";
    script.setAttribute("data-overlays", "bottom");
    script.src = adSenseUrl;
    document.head.append(script);
  }, []);
  return null;
}
