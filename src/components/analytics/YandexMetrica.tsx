import Script from "next/script";
import { YM_COUNTER_ID } from "@/lib/yandex-metrica";

/**
 * Яндекс.Метрика — стандартный snippet с включёнными:
 *   • Clickmap (карта кликов)
 *   • TrackLinks (отслеживание внешних ссылок, включая t.me)
 *   • AccurateTrackBounce (точный показатель отказов)
 *   • Webvisor (запись сессий)
 *
 * Если счётчик не задан в env (NEXT_PUBLIC_YM_COUNTER_ID) — ничего не
 * рендерится. Это позволяет безопасно работать в dev и при первом деплое
 * без счётчика.
 */
export function YandexMetrica() {
  if (!YM_COUNTER_ID) return null;

  const id = YM_COUNTER_ID;

  return (
    <>
      <Script id="yandex-metrica" strategy="afterInteractive">
        {`
          (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
          m[i].l=1*new Date();
          for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
          k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
          (window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");

          ym(${id}, "init", {
            clickmap: true,
            trackLinks: true,
            accurateTrackBounce: true,
            webvisor: true
          });
        `}
      </Script>
      <noscript>
        <div>
          <img
            src={`https://mc.yandex.ru/watch/${id}`}
            style={{ position: "absolute", left: "-9999px" }}
            alt=""
          />
        </div>
      </noscript>
    </>
  );
}
