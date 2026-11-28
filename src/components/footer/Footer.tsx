import { typograf } from "@/lib/typography";
import styles from "./footer.module.css";

export type FooterPlatform = "desktop" | "tablet" | "mobile";

export type FooterProps = Readonly<{
  platform?: FooterPlatform;
  name?: string;
  legalLabel?: string;
  legalHref?: string;
  year?: number;
  disclaimer?: string;
  className?: string;
}>;

export function Footer({
  platform = "desktop",
  name = "Психолог Коробейникова Инна",
  legalLabel = "Правовая информация",
  legalHref = "/privacy",
  year = 2026,
  disclaimer = "",
  className = ""
}: FooterProps) {
  return (
    <footer
      className={`${styles.footer} ${className}`.trim()}
      data-platform={platform}
      data-token-mode={platform}
    >
      <div className={styles.primaryRow}>
        <p className={styles.name}>{name}</p>
        {platform !== "mobile" ? (
          <a className={styles.legal} href={legalHref}>
            {legalLabel}
          </a>
        ) : (
          <p className={styles.copyright}>© {year}</p>
        )}
      </div>

      <div className={styles.secondaryRow}>
        {platform !== "mobile" ? (
          <p className={styles.copyright}>© {year}</p>
        ) : (
          <a className={styles.legal} href={legalHref}>
            {legalLabel}
          </a>
        )}
      </div>

      {disclaimer ? (
        <p className={styles.disclaimer}>{typograf(disclaimer)}</p>
      ) : null}
    </footer>
  );
}
