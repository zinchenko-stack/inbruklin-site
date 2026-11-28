"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";
import styles from "./controls.module.css";

export type TabProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "children" | "type"
> & {
  active?: boolean;
  children: ReactNode;
};

export function Tab({
  active = true,
  children,
  className = "",
  ...props
}: TabProps) {
  return (
    <button
      {...props}
      type="button"
      role="tab"
      aria-selected={active}
      data-active={active ? "yes" : "no"}
      className={`${styles.tab} ${className}`.trim()}
    >
      {children}
    </button>
  );
}
