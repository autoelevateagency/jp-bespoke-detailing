"use client";

import type { CSSProperties, ReactElement } from "react";

import { Button } from "@/components/ui/Button/Button";
import { PhotoSlot } from "@/components/ui/PhotoSlot/PhotoSlot";
import { Reveal } from "@/components/ui/Reveal/Reveal";
import { useDictionary } from "@/context/DictionaryContext";
import { SITE } from "@/data/site";

const SLOT_STYLES: Record<string, CSSProperties> = {
  a: { aspectRatio: "4 / 3", gridColumn: "auto" },
  b: { aspectRatio: "3 / 4" },
  c: { aspectRatio: "inherit" },
  d: { aspectRatio: "1 / 1" },
  e: { aspectRatio: "3 / 2" },
};

export const Work = (): ReactElement => {
  const { dictionary } = useDictionary();
  const { work } = dictionary;

  return (
    <section id="work" className="white">
      <div className="wrap">
        <Reveal variant="up">
          <div className="label">{work.label}</div>
          <h2 style={{ marginBottom: "4rem", maxWidth: "12ch" }}>{work.title}</h2>
        </Reveal>
        <div className="g">
          {work.items.map((item, index) => (
            <Reveal
              key={item.slot}
              as="figure"
              variant="scale"
              delay={index * 110}
              className={`fig ${item.className}`}
              style={{ margin: 0 }}
            >
              <PhotoSlot
                slot={item.slot}
                note={item.photoNote}
                ariaLabel={item.photoAria}
                className={item.className === "a" ? "a" : undefined}
                style={SLOT_STYLES[item.className]}
              />
            </Reveal>
          ))}
        </div>
        <Reveal variant="fade" delay={180}>
          <p style={{ marginTop: "3rem" }}>
            <Button
              href={SITE.instagram}
              variant="line"
              target="_blank"
              rel="noopener noreferrer"
            >
              {work.instagramCta}
            </Button>
          </p>
        </Reveal>
      </div>
    </section>
  );
};
