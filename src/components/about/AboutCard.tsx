"use client";

import { asset } from "@/lib/asset";
import { useEffect, useRef } from "react";
import { typograf } from "@/lib/typography";
import styles from "./about.module.css";

export type AboutCardPlatform = "desktop" | "tablet" | "mobile";

export type AboutCardProps = Readonly<{
  platform?: AboutCardPlatform;
  /**
   * Принудительно держать карточку всегда раскрытой, без скролл-наблюдения
   * и анимаций перехода. Используется для тестовой страницы и сценариев,
   * где нужна статичная подача без размерных прыжков.
   */
  forceOpen?: boolean;
  className?: string;
}>;

export function AboutCard({
  platform = "desktop",
  forceOpen = false,
  className = ""
}: AboutCardProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // forceOpen или mobile — карточка статично «открытая», без IO и анимаций.
    if (forceOpen || platform === "mobile") {
      el.dataset.state = "open";
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.dataset.state = "open";
      return;
    }

    let lastObservedScrollY = window.scrollY;
    let scrollDirection: "up" | "down" = "down";

    const updateScrollDirection = () => {
      const currentScrollY = window.scrollY;

      if (Math.abs(currentScrollY - lastObservedScrollY) > 2) {
        scrollDirection =
          currentScrollY < lastObservedScrollY ? "up" : "down";
        lastObservedScrollY = currentScrollY;
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        updateScrollDirection();
        if (!entry.isIntersecting) return;

        requestAnimationFrame(() => {
          el.dataset.state = scrollDirection === "up" ? "closed" : "open";
        });
      },
      {
        rootMargin: "0px 0px -12% 0px",
        threshold: 0.28
      }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, [platform]);

  return (
    <article
      ref={ref as never}
      className={`${styles.card} ${className}`.trim()}
      data-platform={platform}
      data-state={forceOpen || platform === "mobile" ? "open" : "closed"}
      data-token-mode={platform}
      data-component="about-card"
      data-anchor-focus
    >
      <div className={styles.closedVisual}>
        <img loading="lazy" decoding="async"
          className={styles.closedPhoto}
          src={asset("/about/about-closed.jpg")}
          alt="Инна Коробейникова"
        />
      </div>

      <div className={styles.openContent}>
        <div className={styles.portrait}>
          <picture>
            <source
              media="(max-width: 743px)"
              srcSet={asset("/about/about-portrait-mobile.jpg")}
            />
            <img loading="lazy" decoding="async"
              src={asset("/about/about-portrait-desktop.jpg")}
              alt="Инна Коробейникова"
            />
          </picture>
        </div>

        <div className={styles.copy}>
          <div className={styles.tags}>
            <span>ОБО МНЕ</span>
          </div>

          <div className={styles.text}>
            <h2 className={styles.title}>
              {typograf("Инна Коробейникова — Психолог-консультант")}
            </h2>

            <div className={styles.paragraphs}>
              <p>
                {typograf(
                  "Меня всегда интересовало, почему человек становится именно таким, какой он есть, и почему одни и те же реакции и жизненные сценарии могут повторяться снова и снова, даже когда человек понимает, что они ему мешают."
                )}
              </p>

              <p>
                {typograf(
                  "В работе я опираюсь на КПТ и схема-терапию. Мне близко то, как эти подходы объясняют устройство психики и связывают понимание себя с реальными изменениями в жизни. На сессиях я бережная и любопытная, но не остаюсь просто слушателем: мы замечаем происходящее здесь и сейчас, исследуем эмоции, потребности и отношения между нами. Для меня терапия — это возможность лучше понимать себя и постепенно получать больше свободы в том, как проживать свою жизнь."
                )}
              </p>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
