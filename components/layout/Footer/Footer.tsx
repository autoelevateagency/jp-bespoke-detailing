"use client";

import { useEffect, useState, type ReactElement } from "react";

import { Button } from "@/components/ui/Button/Button";
import { useDictionary } from "@/context/DictionaryContext";
import { SITE } from "@/data/site";

export const Footer = (): ReactElement => {
  const { dictionary } = useDictionary();
  const { footer, nav } = dictionary;
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer>
      <div className="wrap">
        <div className="ft">
          <div>
            <div className="logo" style={{ marginBottom: "1rem" }}>
              <span>
                {nav.brandWordmark} <b>{nav.brandAccent}</b> {nav.brandSuffix}
              </span>
            </div>
            <p>{footer.tagline}</p>
            <p style={{ marginTop: "1.5rem" }}>
              <Button href="#contact" variant="red">
                {footer.cta}
              </Button>
            </p>
          </div>
          <div>
            <h4>{footer.explore}</h4>
            <ul>
              <li>
                <a href="#services">{footer.services}</a>
              </li>
              <li>
                <a href="#work">{footer.work}</a>
              </li>
              <li>
                <a href="#approach">{footer.approach}</a>
              </li>
            </ul>
          </div>
          <div>
            <h4>{footer.contact}</h4>
            <ul>
              <li>
                {SITE.areas[0]} & {SITE.areas[1]}
              </li>
              <li>
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </li>
              <li>
                <a href={SITE.instagram} target="_blank" rel="noopener noreferrer">
                  {footer.instagram}
                </a>
              </li>
              <li>
                <a href={SITE.facebook} target="_blank" rel="noopener noreferrer">
                  {footer.facebook}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="copy">
          <span>
            &copy;{year ? ` ${year}` : ""} {footer.copyright}
          </span>
        </div>
      </div>
    </footer>
  );
};
