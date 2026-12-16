import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactElement } from "react";

type SharedProps = {
  variant?: "red" | "line";
  className?: string;
  children: React.ReactNode;
};

type AnchorProps = SharedProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type NativeButtonProps = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: never;
  };

type ButtonProps = AnchorProps | NativeButtonProps;

const classFor = (variant: SharedProps["variant"], className?: string): string => {
  const base = `btn${variant ? ` ${variant}` : ""}`;
  return className ? `${base} ${className}` : base;
};

export const Button = (props: ButtonProps): ReactElement => {
  const { variant = "red", className, children, ...rest } = props;

  if ("href" in rest && rest.href) {
    const { href, ...anchorRest } = rest as AnchorProps;
    return (
      <a href={href} className={classFor(variant, className)} {...anchorRest}>
        {children}
      </a>
    );
  }

  const buttonRest = rest as NativeButtonProps;
  return (
    <button type={buttonRest.type ?? "button"} className={classFor(variant, className)} {...buttonRest}>
      {children}
    </button>
  );
};
