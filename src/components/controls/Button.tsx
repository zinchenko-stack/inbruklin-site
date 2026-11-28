"use client";

import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  MouseEvent as ReactMouseEvent,
  ReactNode
} from "react";
import { Goals, trackGoal } from "@/lib/yandex-metrica";
import styles from "./controls.module.css";

type ButtonBaseProps = {
  children: ReactNode;
  size?: "s" | "m";
  type?: "primary" | "secondary";
  width?: "hug" | "fill";
  className?: string;
};

type NativeButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "children" | "className" | "type"
> & ButtonBaseProps & {
  href?: never;
  htmlType?: "button" | "submit" | "reset";
};

type LinkButtonProps = Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "children" | "className" | "type"
> & ButtonBaseProps & {
  href: string;
  htmlType?: never;
};

export type ButtonProps = NativeButtonProps | LinkButtonProps;

export function Button({
  children,
  size = "s",
  type = "primary",
  width = "hug",
  htmlType = "button",
  href,
  className = "",
  ...props
}: ButtonProps) {
  const sharedProps = {
    "data-size": size,
    "data-type": type,
    "data-width": width,
    className: `${styles.button} ${className}`.trim()
  };

  if (href) {
    const anchorProps = props as AnchorHTMLAttributes<HTMLAnchorElement>;
    const isTelegram = href.startsWith("https://t.me/") || href.startsWith("tg://");
    const userOnClick = anchorProps.onClick;

    const handleClick = (event: ReactMouseEvent<HTMLAnchorElement>) => {
      if (isTelegram) {
        // Цель «telegram_click» — основной конверсионный event.
        // Срабатывает на все способы открытия: левый клик, средний (новая вкладка),
        // Cmd/Ctrl+клик. Сама навигация не блокируется, default не предотвращаем.
        trackGoal(Goals.telegramClick);
      }
      userOnClick?.(event);
    };

    return (
      <a
        {...anchorProps}
        {...sharedProps}
        href={href}
        onClick={handleClick}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}
      {...sharedProps}
      type={htmlType}
    >
      {children}
    </button>
  );
}
