import { PriceCard } from "@/components/cards";
import { Head } from "@/components/head";
import { Reveal } from "@/components/reveal";
import { scheduleUrl, telegramLinks } from "@/config/contacts";
import { typograf } from "@/lib/typography";
import styles from "./pricing.module.css";

// Те же параметры «framer-style», что в Therapy — единый язык анимации
// для секций с крупными карточками.
const FRAMER_STYLE = { duration: 700, distance: 24 } as const;

export type PricingSectionPlatform = "desktop" | "tablet" | "mobile";

export type PricingSectionProps = Readonly<{
  platform?: PricingSectionPlatform;
  className?: string;
}>;

export function PricingSection({
  platform = "desktop",
  className = ""
}: PricingSectionProps) {
  const sessionPrice = "4000 ₽";
  const sessionDuration = platform === "mobile" ? "1 час" : "60 мин";

  return (
    <section
      className={`${styles.section} ${className}`.trim()}
      data-platform={platform}
      data-token-mode={platform}
      aria-label="Формат и стоимость онлайн сессий"
    >
      <div className={styles.content}>
        <Head
          className={styles.head}
          platform={platform}
          size="m"
          headingLevel="h2"
          anchorFocus
          label="СТОИМОСТЬ"
          title={
            <>
              Формат и стоимость
              <br />
              онлайн сессий
            </>
          }
        />

        <div className={styles.cards}>
          <Reveal
            duration={FRAMER_STYLE.duration}
            distance={FRAMER_STYLE.distance}
          >
            <PriceCard
              platform={platform}
              icon="meeting"
              title="Знакомство"
              description="20-минутная встреча-знакомство: обсудим ваш запрос и насколько нам комфортно в контакте друг с другом"
              price="0 ₽"
              duration="20 мин"
              href={telegramLinks.intro}
              buttonLabel="Написать мне"
            />
          </Reveal>
          <Reveal
            delay={120}
            duration={FRAMER_STYLE.duration}
            distance={FRAMER_STYLE.distance}
          >
            <PriceCard
              platform={platform}
              icon="hour-session"
              title="Психологическая консультация"
              description="Полноценная онлайн консультация для глубокой работы над запросом: разберём проблему и наметим шаги к её решению"
              price={sessionPrice}
              duration={sessionDuration}
              href={scheduleUrl}
              buttonLabel="Выбрать время"
            />
          </Reveal>
        </div>

        <p className={styles.legal}>
          {typograf("Продолжая, вы соглашаетесь")}{" "}
          <a href="/privacy">
            {typograf("с политикой обработки персональных данных")}
          </a>
        </p>
      </div>
    </section>
  );
}
