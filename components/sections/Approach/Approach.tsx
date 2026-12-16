"use client";

import type { ReactElement } from "react";

import { PhotoSlot } from "@/components/ui/PhotoSlot/PhotoSlot";
import { Reveal } from "@/components/ui/Reveal/Reveal";
import { useDictionary } from "@/context/DictionaryContext";

export const Approach = (): ReactElement => {
  const { dictionary } = useDictionary();
  const { approach } = dictionary;

  return (
    <section id="approach" className="dark2">
      <div className="wrap ap">
        <Reveal variant="scale" delay={60}>
          <PhotoSlot
            slot="approach"
            note={approach.photoNote}
            ariaLabel={approach.photoAria}
          />
        </Reveal>
        <div>
          <Reveal variant="right" delay={120}>
            <div className="label">{approach.label}</div>
            <h2>{approach.title}</h2>
            <p style={{ color: "var(--sil)" }}>{approach.body}</p>
          </Reveal>
          <ul>
            {approach.points.map((point, index) => (
              <Reveal
                key={point.title}
                as="li"
                variant="up"
                delay={220 + index * 100}
              >
                {point.title} <span>{point.body}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
