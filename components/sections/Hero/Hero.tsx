"use client";

import type { ReactElement } from "react";

import { Button } from "@/components/ui/Button/Button";
import { PhotoSlot } from "@/components/ui/PhotoSlot/PhotoSlot";
import { Reveal } from "@/components/ui/Reveal/Reveal";
import { useDictionary } from "@/context/DictionaryContext";

export const Hero = (): ReactElement => {
  const { dictionary } = useDictionary();
  const { hero } = dictionary;

  return (
    <section id="top">
      <Reveal variant="scale" className="hero-media" delay={0}>
        <PhotoSlot
          slot="hero"
          note={hero.photoNote}
          ariaLabel={hero.photoAria}
        />
      </Reveal>
      <div className="wrap in hero-in" style={{ width: "100%" }}>
        <Reveal variant="line" delay={180} className="redline" />
        <Reveal variant="up" delay={280}>
          <h1>
            {hero.title} <span>{hero.titleAccent}</span>
          </h1>
        </Reveal>
        <Reveal variant="up" delay={420}>
          <div className="row">
            <p style={{ color: "var(--sil)" }}>{hero.body}</p>
            <div className="cta">
              <Button href="#contact" variant="red">
                {hero.ctaPrimary}
              </Button>
              <Button href="#work" variant="line">
                {hero.ctaSecondary}
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
