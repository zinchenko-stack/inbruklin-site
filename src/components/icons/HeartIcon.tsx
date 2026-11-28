"use client";

import { useEffect, useId, useRef } from "react";
import styles from "./icons.module.css";

export type HeartIconProps = Readonly<{
  className?: string;
  /**
   * Анимировать «рисование» контура при попадании в viewport.
   * Если false — сердечко сразу нарисовано.
   */
  draw?: boolean;
  /** Длительность анимации рисования (мс). По умолчанию 1400. */
  drawDuration?: number;
}>;

// Точный path из Figma (node 2091:1610) — «рукотворное» сердце с двумя
// субпутями (внешний + внутренний контур), которые при fill образуют линию.
const HEART_PATH =
  "M35.5453 23.597C35.7897 22.971 36.0469 22.3965 36.3189 21.7826C39.5936 14.3928 49.9898 8.73044 57.7997 12.5438C59.2942 13.0819 60.6262 14.2731 61.5122 15.5781C65.0752 19.6995 65.0626 26.1341 63.4643 31.0568C61.5984 36.8038 58.4242 41.7462 54.3209 46.1574C54.2999 46.1726 54.279 46.188 54.2581 46.2032C53.2611 47.3149 52.2199 48.386 51.1369 49.414C50.8212 49.7624 50.5977 49.994 50.2498 50.3101C49.3994 51.1397 48.544 51.9642 47.6837 52.7835C46.0961 54.2152 39.2108 60.641 37.4753 60.5254L37.4137 60.436C37.5007 60.2599 37.5156 60.2323 37.6526 60.0924C38.0404 59.7403 38.2586 59.5359 38.5952 59.1376C38.27 59.3182 37.9139 59.5036 37.6619 59.7738C37.4035 59.9618 37.218 60.2436 37.0253 60.5012C34.7772 59.9194 33.5303 58.9852 31.6125 57.8096C27.648 55.3967 24.2127 52.3724 20.8049 49.2307C16.5447 45.3031 12.3869 40.4021 9.81187 35.1861C7.77351 31.0571 6.85922 25.5116 8.37454 21.132C9.45911 17.9975 11.3721 15.5093 14.4148 14.0331C17.56 12.4875 21.1975 12.2828 24.4963 13.466C26.0825 14.0202 28.4265 15.3065 29.8206 16.3132C32.1704 18.0098 34.2922 20.9898 35.5453 23.597ZM34.4916 27.8199C33.8106 26.6225 33.3614 25.0507 32.7172 23.7952C30.7116 19.8869 27.9437 16.9517 23.6212 15.7737C20.9475 15.0333 18.0881 15.4055 15.693 16.8058C13.1237 18.2874 11.9054 20.4644 11.1082 23.246C8.71331 31.6023 15.099 40.3242 20.6575 45.8878C23.0857 48.2984 25.3996 50.4234 28.1646 52.4379C29.5896 53.4761 30.9617 54.7761 32.4007 55.8182C33.5447 56.7476 36.1437 58.2802 37.017 59.2013L37.0294 59.1738C37.8069 57.4653 43.327 52.7641 44.9819 51.2444C46.3065 50.0383 47.5091 48.6909 48.7892 47.4468C54.3601 42.0325 59.0209 35.8668 60.9455 28.2176C62.1096 23.591 62.0948 17.4055 57.0716 15.0579C55.701 14.4172 53.2994 14.0213 51.7925 14.2282C47.1066 14.8425 42.8568 17.2938 39.9788 21.0424C38.8997 22.4255 37.8912 24.2853 37.3009 25.946C37.194 26.2466 36.7711 27.9388 36.6424 28.0639C36.4919 28.0611 36.4815 28.0575 36.3376 28.0096L36.2243 28.0861L36.1897 28.3992C35.9671 28.4724 34.7982 27.9459 34.4916 27.8199Z";

export function HeartIcon({
  className = "",
  draw = false,
  drawDuration = 1400
}: HeartIconProps) {
  const ref = useRef<SVGSVGElement | null>(null);
  // useId даёт стабильный SSR-friendly идентификатор для маски — чтобы
  // несколько экземпляров иконки на странице не конфликтовали по mask id.
  const reactId = useId();
  const maskId = `heart-draw-mask-${reactId.replace(/:/g, "")}`;

  useEffect(() => {
    if (!draw) return;
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.setAttribute("data-drawn", "true");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.setAttribute("data-drawn", "true");
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.4, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [draw]);

  if (!draw) {
    // Простой случай — сразу залитое сердце, без маски и observer'а.
    return (
      <span
        aria-hidden="true"
        className={`${styles.heartIcon} ${className}`.trim()}
      >
        <svg
          className={styles.heartSvg}
          viewBox="0 0 72 72"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d={HEART_PATH} />
        </svg>
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      className={`${styles.heartIcon} ${className}`.trim()}
    >
      <svg
        ref={ref}
        className={styles.heartSvg}
        data-draw="true"
        viewBox="0 0 72 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ "--heart-draw-duration": `${drawDuration}ms` } as never}
      >
        <defs>
          <mask id={maskId} maskUnits="userSpaceOnUse">
            {/*
              Маска: тот же path обводится толстым stroke'ом (12px при
              viewBox 72px достаточно, чтобы покрыть всю «толщину» fill-линии).
              stroke-dasharray=1 + stroke-dashoffset 1 → 0 рисует stroke
              вдоль траектории — fill за маской открывается по этой же линии,
              давая эффект «перо ведёт по контуру».
            */}
            <path
              d={HEART_PATH}
              fill="none"
              stroke="white"
              strokeWidth="12"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength="1"
              className={styles.heartMaskPath}
            />
          </mask>
        </defs>
        <path
          d={HEART_PATH}
          fill="currentColor"
          mask={`url(#${maskId})`}
        />
      </svg>
    </span>
  );
}
