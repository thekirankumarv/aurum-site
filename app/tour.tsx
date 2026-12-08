"use client";

import { useEffect, useRef, useState } from "react";
import type { StaticImageData } from "next/image";
import { Shot } from "./shot";

export type Step = { shot: StaticImageData; kicker: string; title: string; body: string; points: string[]; alt: string };

/** Feature list beside a sticky phone whose screen follows the step in view. */
export function Tour({ steps }: { steps: Step[] }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <div className="tour">
      <ol className="tour-steps">
        {steps.map((s, i) => (
          <li key={s.title} data-i={i} ref={(el) => void (refs.current[i] = el)} className={i === active ? "on" : undefined}>
            <p className="kicker">
              <span>{String(i + 1).padStart(2, "0")}</span> {s.kicker}
            </p>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
            <ul className="points">
              {s.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <div className="phone tour-inline">
              <Shot src={s.shot} alt={s.alt} sizes="(max-width: 720px) 72vw, 320px" />
            </div>
          </li>
        ))}
      </ol>
      <div className="tour-stage" aria-hidden>
        <div className="phone">
          {steps.map((s, i) => (
            <div key={s.title} className={i === active ? "layer on" : "layer"}>
              <Shot src={s.shot} alt={s.alt} sizes="320px" />
            </div>
          ))}
        </div>
        <div className="tour-dots">
          {steps.map((s, i) => (
            <i key={s.title} className={i === active ? "on" : undefined} />
          ))}
        </div>
      </div>
    </div>
  );
}
