"use client";

import { useEffect, useState, type ReactElement } from "react";

import { useDictionary } from "@/context/DictionaryContext";
import { SITE } from "@/data/site";
import { Button } from "@/components/ui/Button/Button";

export const Nav = (): ReactElement => {
  const { dictionary } = useDictionary();
  const { nav } = dictionary;
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = (): void => {
      setSolid(window.scrollY > 40);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = (): void => {
    setOpen(false);
  };

  return (
    <nav id="nav" className={solid ? "solid" : undefined}>
      <a className="logo" href="#top" aria-label={nav.homeAria} onClick={closeMenu}>
        {SITE.logoSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={SITE.logoSrc} alt={SITE.name} />
        ) : (
          <span>
            {nav.brandWordmark} <b>{nav.brandAccent}</b> {nav.brandSuffix}
          </span>
        )}
      </a>
      <button
        className="burger"
        type="button"
        aria-expanded={open}
        aria-controls="links"
        onClick={() => setOpen((value) => !value)}
      >
        {nav.menu}
      </button>
      <div className={`links${open ? " open" : ""}`} id="links">
        <a href="#top" onClick={closeMenu}>
          {nav.home}
        </a>
        <a href="#services" onClick={closeMenu}>
          {nav.services}
        </a>
        <a href="#work" onClick={closeMenu}>
          {nav.work}
        </a>
        <a href="#approach" onClick={closeMenu}>
          {nav.approach}
        </a>
        <a href="#contact" onClick={closeMenu}>
          {nav.contact}
        </a>
        <Button href="#contact" variant="red" onClick={closeMenu}>
          {nav.cta}
        </Button>
      </div>
    </nav>
  );
};
