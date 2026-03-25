import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import styles from "./Button.module.scss";

type Variant = "primary" | "secondary" | "ghost";

type Shared = {
  children: ReactNode;
  className?: string;
  variant?: Variant;
};

type AsButton = Shared &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className"> & {
    href?: undefined;
  };

type AsLink = Shared & {
  href: string;
};

export function Button(props: AsButton | AsLink) {
  if ("href" in props && typeof props.href === "string") {
    const { children, className = "", variant = "primary", href } = props;
    const cls = `${styles.btn} ${styles[`btn_${variant}`]} ${className}`.trim();
    return (
      <Link className={cls} href={href}>
        {children}
      </Link>
    );
  }

  const {
    children,
    className = "",
    variant = "primary",
    type = "button",
    href: _omitHref,
    ...rest
  } = props as AsButton;
  const cls = `${styles.btn} ${styles[`btn_${variant}`]} ${className}`.trim();
  void _omitHref;

  return (
    <button className={cls} type={type} {...rest}>
      {children}
    </button>
  );
}
