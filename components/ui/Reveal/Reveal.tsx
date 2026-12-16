"use client";

import {
  createElement,
  type CSSProperties,
  type ElementType,
  type ReactElement,
  type ReactNode,
} from "react";

import { useReveal } from "@/hooks/useReveal";

export type RevealVariant = "up" | "fade" | "scale" | "left" | "right" | "line";

type RevealProps = {
  as?: ElementType;
  variant?: RevealVariant;
  delay?: number;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  [key: string]: unknown;
};

export const Reveal = ({
  as = "div",
  variant = "up",
  delay = 0,
  className = "",
  style,
  children,
  ...rest
}: RevealProps): ReactElement => {
  const { ref, isInView } = useReveal();

  const classes = [
    "reveal",
    `reveal-${variant}`,
    isInView ? "is-in" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return createElement(
    as,
    {
      ...rest,
      ref,
      className: classes,
      style: {
        ...style,
        "--reveal-delay": `${delay}ms`,
      } as CSSProperties,
    },
    children,
  );
};
