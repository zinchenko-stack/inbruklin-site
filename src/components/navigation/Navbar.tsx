"use client";

import type { MouseEvent } from "react";
import { Button } from "@/components/controls";
import { Logo } from "@/components/icons";
import { externalLinkProps, telegramLinks } from "@/config/contacts";
import styles from "./navigation.module.css";

export type NavbarPlatform = "desktop" | "tablet" | "mobile";

export type NavbarItem = Readonly<{
  label: string;
  href: string;
}>;

export type NavbarProps = Readonly<{
  platform?: NavbarPlatform;
  width?: "hug" | "fill";
  items?: readonly NavbarItem[];
  ctaLabel?: string;
  ctaHref?: string;
  className?: string;
}>;

const defaultItems: readonly NavbarItem[] = [
  { label: "Обо мне", href: "#about" },
  { label: "Запросы", href: "#problems" },
  { label: "Подход", href: "#approach" },
  { label: "Цены", href: "#prices" }
];

let anchorTransitionRunning = false;

function scrollAnchorIntoPosition(
  target: HTMLElement,
  navigation: HTMLElement
) {
  if (target === document.documentElement) {
    window.scrollTo({ top: 0, behavior: "auto" });
    return;
  }

  const focusElement = [...target.querySelectorAll<HTMLElement>(
    "[data-anchor-focus]"
  )].find((element) => {
    const rect = element.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  });
  const focusRect = (focusElement ?? target).getBoundingClientRect();
  const navigationRect = navigation.getBoundingClientRect();
  const gap =
    (window.innerWidth >= 1200 ? 16 : window.innerWidth >= 744 ? 14 : 12) +
    30;
  const top = Math.max(
    0,
    window.scrollY + focusRect.top - navigationRect.bottom - gap
  );

  window.scrollTo({ top, behavior: "auto" });
}

function navigateToAnchor(
  event: MouseEvent<HTMLAnchorElement>,
  href: string
) {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey ||
    !href.startsWith("#")
  ) {
    return;
  }

  const target =
    href === "#"
      ? document.documentElement
      : document.getElementById(decodeURIComponent(href.slice(1)));

  if (!target) {
    return;
  }

  event.preventDefault();

  if (anchorTransitionRunning) {
    return;
  }

  const pageContent = document.querySelector<HTMLElement>(
    "[data-page-content]"
  );
  const navigation = event.currentTarget.closest<HTMLElement>("nav");
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (
    !pageContent ||
    !navigation ||
    reduceMotion ||
    typeof pageContent.animate !== "function"
  ) {
    if (navigation) {
      scrollAnchorIntoPosition(target, navigation);
    } else {
      target.scrollIntoView({ behavior: "auto", block: "start" });
    }
    window.history.pushState(null, "", href || "#");
    return;
  }

  anchorTransitionRunning = true;

  const fadeOut = pageContent.animate([{ opacity: 1 }, { opacity: 0 }], {
    duration: 120,
    easing: "ease-out",
    fill: "forwards"
  });

  void fadeOut.finished
    .then(() => {
      fadeOut.cancel();
      scrollAnchorIntoPosition(target, navigation);
      window.history.pushState(null, "", href || "#");

      const fadeIn = pageContent.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: 180,
        easing: "ease-out",
        fill: "forwards"
      });

      return fadeIn.finished.finally(() => fadeIn.cancel());
    })
    .catch(() => {
      fadeOut.cancel();
    })
    .finally(() => {
      anchorTransitionRunning = false;
    });
}

export function Navbar({
  platform = "desktop",
  width = "hug",
  items = defaultItems,
  ctaLabel = "Записаться",
  ctaHref = telegramLinks.session,
  className = ""
}: NavbarProps) {
  return (
    <nav
      className={`${styles.navbar} ${className}`.trim()}
      data-platform={platform}
      data-width={width}
      data-token-mode={platform}
      aria-label="Основная навигация"
    >
      <a
        className={styles.logoLink}
        href="#"
        aria-label="На главную"
        onClick={(event) => navigateToAnchor(event, "#")}
      >
        <Logo platform={platform} />
      </a>

      {platform !== "mobile" && (
        <div className={styles.links}>
          {items.map((item) => (
            <a
              key={item.href}
              className={styles.link}
              href={item.href}
              onClick={(event) => navigateToAnchor(event, item.href)}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}

      <Button
        className={styles.cta}
        href={ctaHref}
        size="s"
        type="primary"
        width="hug"
        onClick={(event) => navigateToAnchor(event, ctaHref)}
        {...externalLinkProps}
      >
        {ctaLabel}
      </Button>
    </nav>
  );
}
