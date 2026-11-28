/**
 * Утилиты для работы с Яндекс.Метрикой.
 * Счётчик ID берётся из публичной env-переменной — задаётся в Vercel
 * (Settings → Environment Variables) и в `.env.local` для dev.
 */

declare global {
  interface Window {
    ym?: (
      counterId: number,
      action: string,
      ...args: unknown[]
    ) => void;
  }
}

export const YM_COUNTER_ID = process.env.NEXT_PUBLIC_YM_COUNTER_ID
  ? Number(process.env.NEXT_PUBLIC_YM_COUNTER_ID)
  : null;

/**
 * Безопасно проверяет, что Метрика инициализирована и счётчик задан.
 * Возвращает counterId или null. На сервере / без env — всегда null.
 */
function getCounter(): number | null {
  if (typeof window === "undefined") return null;
  if (!YM_COUNTER_ID || Number.isNaN(YM_COUNTER_ID)) return null;
  if (typeof window.ym !== "function") return null;
  return YM_COUNTER_ID;
}

/**
 * Достижение цели — основной способ считать конверсии.
 * Цель нужно предварительно создать в Метрике (тип «JavaScript-событие»).
 */
export function trackGoal(goalName: string, params?: Record<string, unknown>) {
  const id = getCounter();
  if (!id) return;
  if (params) {
    window.ym?.(id, "reachGoal", goalName, params);
  } else {
    window.ym?.(id, "reachGoal", goalName);
  }
}

/** Готовые названия целей, чтобы не разъезжались по проекту. */
export const Goals = {
  telegramClick: "telegram_click",
  privacyView: "privacy_view"
} as const;
