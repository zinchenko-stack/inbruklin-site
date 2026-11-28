import { Button } from "@/components/controls";
import {
  RequestIcon,
  type RequestIconType
} from "@/components/icons";
import { externalLinkProps } from "@/config/contacts";
import { typograf } from "@/lib/typography";
import type { CardPlatform } from "./NumCard";
import styles from "./cards.module.css";

export type PriceCardProps = Readonly<{
  title: string;
  description: string;
  price: string;
  duration: string;
  icon?: Extract<RequestIconType, "meeting" | "hour-session">;
  href?: string;
  buttonLabel?: string;
  platform?: CardPlatform;
  className?: string;
}>;

export function PriceCard({
  title,
  description,
  price,
  duration,
  icon = "meeting",
  href = "#contact",
  buttonLabel = "Записаться",
  platform = "auto",
  className = ""
}: PriceCardProps) {
  return (
    <article
      className={`${styles.card} ${styles.priceCard} ${className}`.trim()}
      data-platform={platform}
      data-token-mode={platform === "auto" ? undefined : platform}
    >
      <div className={styles.priceHead}>
        <RequestIcon type={icon} size={72} className={styles.priceIcon} />

        <div className={styles.priceText}>
          <h3 className={styles.title}>{typograf(title)}</h3>
          <p className={styles.description}>{typograf(description)}</p>
        </div>
      </div>

      <div className={styles.priceFooter}>
        <div className={styles.priceLine}>
          <span className={styles.price}>{price}</span>
          <span className={styles.duration}>/ {duration}</span>
        </div>

        <Button
          href={href}
          size="s"
          type="primary"
          width={platform === "mobile" ? "fill" : "hug"}
          className={styles.priceButton}
          {...(href.startsWith("http") ? externalLinkProps : {})}
        >
          {buttonLabel}
        </Button>
      </div>
    </article>
  );
}
