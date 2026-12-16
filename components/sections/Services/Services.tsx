"use client";

import type { ReactElement } from "react";

import { Reveal } from "@/components/ui/Reveal/Reveal";
import { useDictionary } from "@/context/DictionaryContext";

export const Services = (): ReactElement => {
  const { dictionary } = useDictionary();
  const { services } = dictionary;

  return (
    <section id="services" className="light">
      <div className="wrap">
        <div className="head">
          <Reveal variant="up">
            <div>
              <div className="label">{services.label}</div>
              <h2>{services.title}</h2>
            </div>
          </Reveal>
          <Reveal variant="fade" delay={160}>
            <p className="svc-note">{services.priceNote}</p>
          </Reveal>
        </div>
        <div className="svc">
          {services.items.map((item, index) => (
            <Reveal
              key={item.id}
              as="a"
              variant="up"
              delay={index * 120}
              href="#contact"
              data-service={item.serviceValue}
            >
              <div className="svc-top">
                <h3>{item.title}</h3>
                <span className="svc-price">{item.price}</span>
              </div>
              <p>{item.body}</p>
              <ul className="svc-includes">
                {item.includes.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <em>{services.enquire}</em>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
