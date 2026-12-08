"use client";

import Image, { type StaticImageData } from "next/image";
import { useState } from "react";

/** An image that shimmers while loading and shows its caption if it fails. */
export function Shot({ src, alt, sizes = "(max-width: 720px) 62vw, 300px", priority }: { src: StaticImageData; alt: string; sizes?: string; priority?: boolean }) {
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  return (
    <div className="shot" data-state={state} style={{ aspectRatio: `${src.width} / ${src.height}` }}>
      {state === "error" ? (
        <span className="shot-missing">{alt}</span>
      ) : (
        <Image src={src} alt={alt} sizes={sizes} priority={priority} onLoad={() => setState("ready")} onError={() => setState("error")} />
      )}
    </div>
  );
}
