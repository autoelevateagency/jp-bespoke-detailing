"use client";

import type { ReactElement } from "react";

import { PhotoSlot } from "@/components/ui/PhotoSlot/PhotoSlot";
import { Reveal } from "@/components/ui/Reveal/Reveal";
import { useDictionary } from "@/context/DictionaryContext";
import { SITE } from "@/data/site";

export const MobileCare = (): ReactElement => {
  const { dictionary } = useDictionary();
  const { mobile } = dictionary;

  return (
    <section className="mob">
      <Reveal variant="scale" className="mob-media">
        <PhotoSlot
          slot="mobile"
          note={mobile.photoNote}
          ariaLabel={mobile.photoAria}
        />
      </Reveal>
      <div className="wrap" style={{ width: "100%" }}>
        <Reveal variant="up" delay={120}>
          <div className="label">{mobile.label}</div>
          <h2>{mobile.title}</h2>
          <p style={{ color: "var(--sil)" }}>{mobile.body}</p>
        </Reveal>
        <Reveal variant="up" delay={260}>
          <div className="areas">
            {SITE.areas.map((area) => (
              <span key={area}>{area}</span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
