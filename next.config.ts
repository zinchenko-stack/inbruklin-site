import type { NextConfig } from "next";

/**
 * Базовая безопасность для сайта-визитки.
 * Заголовки не блокируют Telegram-ссылки, Яндекс.Метрику или VK Pixel,
 * но защищают от кликджекинга, MIME-сниффинга и утечки рефереров.
 */
const securityHeaders = [
  // Запрещаем встраивать сайт в iframe — защита от clickjacking.
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  // Браузер не угадывает MIME-тип файлов.
  { key: "X-Content-Type-Options", value: "nosniff" },
  // При переходе на сторонний домен передаётся только origin, без полного пути.
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // Запрещаем использование чувствительных API, которые сайту не нужны.
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=()"
  },
  // Принудительный HTTPS на год; preload пока без подписки.
  {
    key: "Strict-Transport-Security",
    value: "max-age=31536000; includeSubDomains"
  }
];

// Хостинг — GitHub Pages: чистая статика (`out/`). Vercel из России обрывает
// загрузку страницы на ~10–18 КБ (замер 2026-11-28), GitHub Pages — нет.
// GitHub Pages не умеет отдавать свои заголовки, поэтому securityHeaders
// применяются только при запуске через `next start`/`next dev`; Referrer-Policy
// продублирована метатегом в layout.
// BASE_PATH — только для проверки на <user>.github.io/<repo> до переключения домена.
const isStaticExport = process.env.NEXT_OUTPUT !== "server";
const basePath = process.env.BASE_PATH || undefined;

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Для картинок из public/ (см. src/lib/asset.ts): Next сам префиксует только _next/.
  env: { NEXT_PUBLIC_BASE_PATH: basePath ?? "" },
  ...(isStaticExport
    ? { output: "export" as const, trailingSlash: true, basePath, images: { unoptimized: true } }
    : {
        async headers() {
          return [
            {
              source: "/:path*",
              headers: securityHeaders
            }
          ];
        }
      })
};

export default nextConfig;
