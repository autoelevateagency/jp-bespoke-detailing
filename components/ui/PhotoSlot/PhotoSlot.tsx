import type { CSSProperties, ReactElement } from "react";

import { IMAGE_SLOTS, type ImageSlotKey } from "@/data/site";

type PhotoSlotProps = {
  slot: ImageSlotKey;
  note: string;
  ariaLabel: string;
  className?: string;
  style?: CSSProperties;
};

export const PhotoSlot = ({
  slot,
  note,
  ariaLabel,
  className = "",
  style,
}: PhotoSlotProps): ReactElement => {
  const src = IMAGE_SLOTS[slot];
  const hasImage = Boolean(src);

  const backgroundStyle: CSSProperties = hasImage
    ? {
        ...style,
        backgroundImage: `url("${src}")`,
      }
    : style ?? {};

  return (
    <div
      className={`ph${hasImage ? " has" : ""}${className ? ` ${className}` : ""}`}
      data-slot={slot}
      data-note={note}
      role="img"
      aria-label={ariaLabel}
      style={backgroundStyle}
    >
      <i
        style={
          hasImage
            ? { backgroundImage: `url("${src}")` }
            : undefined
        }
      />
    </div>
  );
};
