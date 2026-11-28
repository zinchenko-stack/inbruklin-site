"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { RequestIcon } from "@/components/icons";
import { Tag } from "@/components/tags";
import { bookingLabel } from "@/lib/booking-month";
import { typograf } from "@/lib/typography";
import styles from "./head.module.css";

export type HeadPlatform = "desktop" | "tablet" | "mobile";
export type HeadSize = "l" | "m";

export type HeadProps = Readonly<{
  title: ReactNode;
  label: string;
  /**
   * Плашка «Открыта запись на …»: после загрузки пересчитать месяц в браузере.
   * Сайт статический (GitHub Pages), поэтому значение из сборки устаревает.
   */
  liveBookingLabel?: boolean;
  platform?: HeadPlatform;
  size?: HeadSize;
  headingLevel?: "h1" | "h2";
  anchorFocus?: boolean;
  className?: string;
}>;

export function Head({
  title,
  label,
  liveBookingLabel = false,
  platform = "desktop",
  size = "l",
  headingLevel = "h2",
  anchorFocus = false,
  className = ""
}: HeadProps) {
  const ref = useRef<HTMLElement | null>(null);
  const Heading = headingLevel;
  const [currentLabel, setCurrentLabel] = useState(label);
  const renderedLabel = typograf(currentLabel);

  useEffect(() => {
    setCurrentLabel(liveBookingLabel ? bookingLabel() : label);
  }, [label, liveBookingLabel]);
  const renderedTitle = typeof title === "string" ? typograf(title) : title;

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      element.dataset.reveal = "visible";
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        requestAnimationFrame(() => {
          element.dataset.reveal = "visible";
        });
        observer.unobserve(element);
      },
      {
        rootMargin: "0px 0px -10% 0px",
        threshold: platform === "mobile" ? 0.2 : 0.3
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [platform]);

  return (
    <header
      ref={ref}
      className={`${styles.head} ${className}`.trim()}
      data-platform={platform}
      data-size={size}
      data-token-mode={platform}
      data-reveal="pending"
    >
      {size === "l" ? (
        <div className={styles.info} data-head-part="info">
          <RequestIcon type="flower" size={40} />
          <p className={styles.largeLabel}>{renderedLabel}</p>
        </div>
      ) : (
        <div className={styles.tagContainer} data-head-part="info">
          <Tag
            className={styles.tag}
            color="accent"
            anchorFocus={anchorFocus}
          >
            {renderedLabel}
          </Tag>
        </div>
      )}

      <div className={styles.titleContainer} data-head-part="title">
        <Heading className={styles.title}>{renderedTitle}</Heading>
      </div>
    </header>
  );
}
