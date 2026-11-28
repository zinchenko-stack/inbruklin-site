"use client";

import type { ReactNode } from "react";
import { useId, useState } from "react";
import { CaretIcon } from "@/components/icons";
import styles from "./cards.module.css";

export type DisclosureCardProps = Readonly<{
  header: ReactNode;
  children: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
  headClassName?: string;
  contentClassName?: string;
}>;

export function DisclosureCard({
  header,
  children,
  open,
  defaultOpen = false,
  onOpenChange,
  className = "",
  headClassName = "",
  contentClassName = ""
}: DisclosureCardProps) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const contentId = useId();
  const isControlled = open !== undefined;
  const isOpen = isControlled ? open : internalOpen;

  function toggle() {
    const nextOpen = !isOpen;

    if (!isControlled) {
      setInternalOpen(nextOpen);
    }

    onOpenChange?.(nextOpen);
  }

  return (
    <article
      className={`${styles.disclosureCard} ${className}`.trim()}
      data-open={isOpen ? "yes" : "no"}
    >
      <button
        type="button"
        className={`${styles.disclosureHead} ${headClassName}`.trim()}
        aria-expanded={isOpen}
        aria-controls={contentId}
        onClick={toggle}
      >
        {header}
        <CaretIcon
          className={styles.disclosureCaret}
          direction={isOpen ? "up" : "down"}
        />
      </button>

      <div
        id={contentId}
        className={styles.disclosureReveal}
        aria-hidden={!isOpen}
      >
        <div className={styles.disclosureRevealInner}>
          <div className={contentClassName}>{children}</div>
        </div>
      </div>
    </article>
  );
}
