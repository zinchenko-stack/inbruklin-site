"use client";

import { useEffect, useState } from "react";
import { typograf } from "@/lib/typography";
import styles from "./cookie-consent.module.css";

const STORAGE_KEY = "cookie-consent";

export type CookieConsentProps = Readonly<{
  policyHref?: string;
}>;

/**
 * Информирующий баннер об использовании cookie (152-ФЗ).
 * Модель «подразумеваемого согласия»: продолжая пользоваться сайтом,
 * посетитель соглашается с обработкой. Кнопка «Понятно» лишь закрывает баннер,
 * факт закрытия сохраняется в localStorage, чтобы не показывать его снова.
 *
 * Основание для Яндекс.Метрики — законный интерес, поэтому счётчик блокировать
 * до закрытия баннера не нужно. Если добавишь рекламные пиксели (VK и т.п.) —
 * для них лучше вернуться к явному согласию (кнопки «Принять/Отклонить»).
 */
export function CookieConsent({ policyHref = "/privacy" }: CookieConsentProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!window.localStorage.getItem(STORAGE_KEY)) {
        setVisible(true);
      }
    } catch {
      // localStorage недоступен (приватный режим и т.п.) — показываем баннер.
      setVisible(true);
    }
  }, []);

  function dismiss() {
    try {
      window.localStorage.setItem(STORAGE_KEY, "acknowledged");
    } catch {
      // Игнорируем — пользователь всё равно продолжит работу.
    }
    setVisible(false);
  }

  if (!visible) {
    return null;
  }

  return (
    <div
      className={styles.root}
      role="region"
      aria-label="Уведомление об использовании cookie"
    >
      <p className={styles.text}>
        {typograf("Этот сайт использует cookie. Продолжая, вы соглашаетесь с")}
        {" "}
        <a className={styles.link} href={policyHref}>
          {typograf("политикой конфиденциальности")}
        </a>
      </p>
      <button
        type="button"
        className={styles.close}
        onClick={dismiss}
        aria-label="Закрыть"
      >
        ×
      </button>
    </div>
  );
}
