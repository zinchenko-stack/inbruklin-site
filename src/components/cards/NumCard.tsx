import { typograf } from "@/lib/typography";
import styles from "./cards.module.css";

export type CardPlatform = "auto" | "desktop" | "tablet" | "mobile";

export type NumCardProps = Readonly<{
  number: string | number;
  title: string;
  description: string;
  platform?: CardPlatform;
  variant?: "default" | "therapy";
  className?: string;
}>;

export function NumCard({
  number,
  title,
  description,
  platform = "auto",
  variant = "default",
  className = ""
}: NumCardProps) {
  return (
    <article
      className={`${styles.card} ${styles.numCard} ${className}`.trim()}
      data-platform={platform}
      data-variant={variant}
      data-token-mode={platform === "auto" ? undefined : platform}
    >
      <div className={styles.number} aria-hidden="true">
        {number}
      </div>

      <div className={styles.numContent}>
        <h3 className={styles.title}>{typograf(title)}</h3>
        <p className={styles.description}>{typograf(description)}</p>
      </div>
    </article>
  );
}
