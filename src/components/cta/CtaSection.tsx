import { Button } from "@/components/controls";
import { HeartIcon } from "@/components/icons";
import { externalLinkProps, telegramLinks } from "@/config/contacts";
import styles from "./cta.module.css";

export type CtaSectionPlatform = "desktop" | "tablet" | "mobile";

export type CtaSectionProps = Readonly<{
  platform?: CtaSectionPlatform;
  className?: string;
}>;

export function CtaSection({
  platform = "desktop",
  className = ""
}: CtaSectionProps) {
  return (
    <section
      className={`${styles.section} ${className}`.trim()}
      data-platform={platform}
      data-token-mode={platform}
      aria-label="Связаться со мной"
    >
      <div className={styles.content}>
        <div className={styles.head}>
          <div className={styles.title} data-anchor-focus>
            <HeartIcon draw />
            <h2>Все еще сомневаетесь?</h2>
          </div>
        </div>

        <div className={styles.action}>
          <p className={styles.description}>
            Напишите мне и обсудим, как я могу помочь.
            <br />
            Обычно отвечаю в течение дня.
          </p>
          <Button
            className={styles.button}
            href={telegramLinks.question}
            size="s"
            type="secondary"
            {...externalLinkProps}
          >
            Написать в Telegram
          </Button>
        </div>
      </div>
    </section>
  );
}
