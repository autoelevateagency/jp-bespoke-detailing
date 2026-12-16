"use client";

import type { ReactElement } from "react";

import { Button } from "@/components/ui/Button/Button";
import { Reveal } from "@/components/ui/Reveal/Reveal";
import { useDictionary } from "@/context/DictionaryContext";
import { SITE } from "@/data/site";

export const Contact = (): ReactElement => {
  const { dictionary } = useDictionary();
  const { contact } = dictionary;

  return (
    <section id="contact" className="light">
      <div className="wrap enq enq-cta">
        <Reveal variant="up">
          <div>
            <div className="label">{contact.label}</div>
            <h2>{contact.title}</h2>
            <p style={{ marginTop: "1.6rem", color: "#44474c" }}>{contact.body}</p>
            <div className="area">
              {SITE.areas[0]}
              <br />
              {SITE.areas[1]}
            </div>
            <p>
              <a className="mail" href={`mailto:${SITE.email}`}>
                {SITE.email}
              </a>
            </p>
            <div className="cta" style={{ marginTop: "1.8rem" }}>
              <Button href={`mailto:${SITE.email}`} variant="red">
                {contact.emailCta}
              </Button>
              <Button
                href={SITE.instagram}
                variant="line"
                target="_blank"
                rel="noopener noreferrer"
              >
                {contact.instagramCta}
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
