"use client";

import {
  useEffect,
  useRef,
  type CSSProperties,
  type ReactNode
} from "react";
import styles from "./reveal.module.css";

export type RevealProps = Readonly<{
  children: ReactNode;
  /** Задержка перед стартом анимации в мс — для последовательного появления. */
  delay?: number;
  /**
   * Когда запускать. Доля высоты элемента, которая должна показаться:
   * 0 — как только верх элемента появился в окне, 0.2 — когда видна 1/5 и т.д.
   */
  threshold?: number;
  /** Тег обёртки. По умолчанию div. */
  as?: "div" | "li" | "section" | "article" | "span";
  /**
   * Inline-режим: обёртка не растягивается на 100% и ведёт себя как
   * inline-block. Нужно для пилюль/чипов внутри flex-wrap, чтобы они
   * сохраняли auto-ширину.
   */
  inline?: boolean;
  /**
   * Длительность анимации (мс). По умолчанию 500 — лёгкое появление как у
   * problem/edu карточек. Для «framer-style» подачи стоит увеличить до 700–800.
   */
  duration?: number;
  /** Сдвиг по Y в пикселях, с которого стартует элемент. По умолчанию 10. */
  distance?: number;
  /** CSS easing-функция. По умолчанию — спокойный cubic-bezier(0.22, 1, 0.36, 1). */
  easing?: string;
  className?: string;
  style?: CSSProperties;
}>;

/**
 * Плавное появление при входе в viewport: opacity 0 → 1 + translateY → 0.
 * Запускается один раз. Уважает prefers-reduced-motion.
 *
 * Параметры по умолчанию подобраны под problem/edu карточки. Для секций
 * с более выраженным «framer-style» появлением можно передать duration={700}
 * и distance={24}.
 */
export function Reveal({
  children,
  delay = 0,
  threshold = 0.15,
  as: Tag = "div",
  duration,
  distance,
  easing,
  inline = false,
  className = "",
  style
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Если пользователь не хочет анимаций — сразу показываем.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.setAttribute("data-revealed", "true");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.setAttribute("data-revealed", "true");
            observer.unobserve(el);
          }
        });
      },
      { threshold, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  // CSS-переменные позволяют переопределять параметры точечно через пропсы,
  // не дублируя CSS-правила. См. .reveal в reveal.module.css.
  const overrides: Record<string, string> = {};
  if (delay > 0) overrides["--reveal-delay"] = `${delay}ms`;
  if (duration !== undefined) overrides["--reveal-duration"] = `${duration}ms`;
  if (distance !== undefined) overrides["--reveal-distance"] = `${distance}px`;
  if (easing !== undefined) overrides["--reveal-easing"] = easing;

  const mergedStyle: CSSProperties = {
    ...style,
    ...overrides
  } as CSSProperties;

  const classes = [styles.reveal, inline ? styles.inline : "", className]
    .filter(Boolean)
    .join(" ");

  return (
    <Tag ref={ref as never} className={classes} style={mergedStyle}>
      {children}
    </Tag>
  );
}
