/**
 * Месяц, на который открыта запись — для плашки в первом экране.
 *
 * Правило: до 15 числа зовём на текущий месяц, с 15-го — на следующий.
 * Так плашка не звучит странно в конце месяца, когда записываться в него
 * уже поздно.
 *
 * Дата берётся в московском поясе, а не в поясе сборки или браузера: иначе
 * переключение 15 числа происходило бы не в полночь по Москве. В HTML месяц
 * попадает на дату сборки, а в браузере сразу пересчитывается — сайт
 * статический (GitHub Pages), см. `liveBookingLabel` в `Head`.
 */

const MONTHS = [
  "январь",
  "февраль",
  "март",
  "апрель",
  "май",
  "июнь",
  "июль",
  "август",
  "сентябрь",
  "октябрь",
  "ноябрь",
  "декабрь"
] as const;

const TIME_ZONE = "Europe/Moscow";

/** С этого числа плашка начинает звать на следующий месяц. */
const SWITCH_DAY = 15;

/** Возвращает название месяца в винительном падеже («на ноябрь»). */
export function bookingMonth(now: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: TIME_ZONE,
    month: "numeric",
    day: "numeric"
  }).formatToParts(now);

  const part = (type: "month" | "day") =>
    Number(parts.find((p) => p.type === type)?.value);

  // Intl отдаёт месяц как 1–12, в индекс массива переводим вычитанием.
  const monthIndex = part("month") - 1;
  const shift = part("day") >= SWITCH_DAY ? 1 : 0;

  return MONTHS[(monthIndex + shift) % 12];
}

/** Готовая строка для плашки: «Открыта запись на ноябрь». */
export function bookingLabel(now?: Date): string {
  return `Открыта запись на ${bookingMonth(now)}`;
}
