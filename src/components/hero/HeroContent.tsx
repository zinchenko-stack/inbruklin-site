import { Button } from "@/components/controls";
import { Head } from "@/components/head";
import {
  externalLinkProps,
  scheduleUrl,
  telegramLinks
} from "@/config/contacts";
import { bookingLabel } from "@/lib/booking-month";
import { typograf } from "@/lib/typography";
import styles from "./hero.module.css";

export type HeroContentPlatform = "desktop" | "tablet" | "mobile";

export type HeroContentProps = Readonly<{
  platform?: HeroContentPlatform;
  width?: "hug" | "fill";
  label?: string;
  title?: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
  scheduleLabel?: string;
  scheduleHref?: string;
  className?: string;
}>;

export function HeroContent({
  platform = "desktop",
  width = "hug",
  label,
  title = "Помогаю справиться с тревогой, самокритикой и сложными чувствами в отношениях",
  description = "Разбираем ваши мысли, эмоции и реакции, чтобы постепенно менять привычные сценарии.",
  ctaLabel = "Написать мне в Telegram",
  ctaHref = telegramLinks.session,
  scheduleLabel,
  scheduleHref = scheduleUrl,
  className = ""
}: HeroContentProps) {
  return (
    <section
      className={`${styles.heroContent} ${className}`.trim()}
      data-platform={platform}
      data-width={width}
      data-token-mode={platform}
      aria-label="Главное предложение"
    >
      <Head
        className={styles.heroHead}
        platform={platform}
        size="l"
        headingLevel="h1"
        label={label ?? bookingLabel()}
        liveBookingLabel={label === undefined}
        title={title}
      />

      <div className={styles.bottom}>
        <p className={styles.description}>{typograf(description)}</p>

        <div className={styles.action}>
          <Button
            className={styles.cta}
            href={ctaHref}
            size="s"
            type="primary"
            width={platform === "mobile" ? "fill" : "hug"}
            {...externalLinkProps}
          >
            {ctaLabel}
          </Button>

          <Button
            className={styles.schedule}
            href={scheduleHref}
            size="s"
            type="secondary"
            width={platform === "mobile" ? "fill" : "hug"}
            {...externalLinkProps}
          >
            {scheduleLabel ??
              (platform === "mobile"
                ? "Мое расписание"
                : "Смотреть расписание")}
          </Button>
        </div>
      </div>
    </section>
  );
}
