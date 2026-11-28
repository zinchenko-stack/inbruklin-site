const TELEGRAM_BASE = "https://t.me/inbruklin";

function telegramWithText(text: string): string {
  return `${TELEGRAM_BASE}?text=${encodeURIComponent(text)}`;
}

/**
 * Прямые ссылки в Telegram с предзаполненным текстом — как на inbruklin.ru.
 * Каждый сценарий открывает чат с @inbruklin и подставляет готовое сообщение.
 */
export const telegramLinks = {
  /** Бесплатное знакомство, 20 минут: первая кнопка hero и карточка «Знакомство». */
  intro: telegramWithText(
    "Привет, хочу записаться на первую бесплатную 20-минутную консультацию"
  ),
  /** Вопрос перед записью (финальный блок «Все еще сомневаетесь?»). */
  question: telegramWithText(
    "Привет, я с сайта inbruklin.ru. У меня есть вопрос:"
  ),
  /** Часовая консультация — основная кнопка (hero, навбар, карточка «Часовая сессия»). */
  session: telegramWithText(
    "Привет, хочу записаться на часовую консультацию"
  )
} as const;

/** Внешний сервис записи — вторая кнопка в первом экране. */
export const scheduleUrl = "https://booking.inbruklin.ru/schedule";

/** Атрибуты для открытия Telegram в новой вкладке. */
export const externalLinkProps = {
  target: "_blank",
  rel: "noopener noreferrer"
} as const;
