"use client";

import { useEffect, useState } from "react";
import { DisclosureCard } from "@/components/cards";
import { typograf } from "@/lib/typography";
import styles from "./education.module.css";

export type EducationDisclosureCardProps = Readonly<{
  category: string;
  title: string;
  organization: string;
  year: string;
  logoSrc: string;
  documentSrc: string;
  documentAlt: string;
  documentVariant?: "diploma" | "no-diploma";
  logoFit?: "cover" | "contain";
  /** Вертикальный документ: на мобиле получает вертикальное окно. */
  documentOrientation?: "landscape" | "portrait";
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
}>;

export function EducationDisclosureCard({
  category,
  title,
  organization,
  year,
  logoSrc,
  documentSrc,
  documentAlt,
  documentVariant = "diploma",
  logoFit = "cover",
  documentOrientation = "landscape",
  open,
  defaultOpen = false,
  onOpenChange,
  className = ""
}: EducationDisclosureCardProps) {
  const [previewOpen, setPreviewOpen] = useState(false);

  useEffect(() => {
    if (!previewOpen) {
      return;
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setPreviewOpen(false);
      }
    }

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [previewOpen]);

  return (
    <>
      <DisclosureCard
        className={`${styles.educationDisclosureCard} ${className}`.trim()}
        headClassName={styles.educationDisclosureHead}
        contentClassName={styles.educationDiploma}
        open={open}
        defaultOpen={defaultOpen}
        onOpenChange={onOpenChange}
        header={
          <>
            <span className={styles.disclosureLogoContainer}>
              <img loading="lazy" decoding="async"
                className={styles.disclosureLogo}
                src={logoSrc}
                alt=""
                data-fit={logoFit}
              />
            </span>
            <span className={styles.educationDisclosureText}>
              <span className={styles.educationCategory}>
                {typograf(category)}
              </span>
              <span className={styles.educationDisclosureTitle}>
                {typograf(title)}
              </span>
              <span className={styles.educationMeta}>
                {typograf(`${organization} • ${year}`)}
              </span>
            </span>
          </>
        }
      >
        {documentVariant === "no-diploma" ? (
          <img loading="lazy" decoding="async"
            className={`${styles.educationDiplomaImage} ${styles.educationDiplomaStatic}`.trim()}
            src={documentSrc}
            alt={documentAlt}
          />
        ) : (
          <button
            className={styles.educationDiplomaPreview}
            type="button"
            data-document-variant={documentVariant}
            data-orientation={documentOrientation}
            onClick={() => setPreviewOpen(true)}
            aria-label={`Увеличить документ: ${documentAlt}`}
          >
            <img loading="lazy" decoding="async"
              className={styles.educationDiplomaImage}
              src={documentSrc}
              alt={documentAlt}
            />
          </button>
        )}
      </DisclosureCard>

      {documentVariant !== "no-diploma" && previewOpen && (
        <div
          className={styles.previewOverlay}
          role="dialog"
          aria-modal="true"
          aria-label={`Просмотр документа: ${documentAlt}`}
          onClick={() => setPreviewOpen(false)}
        >
          <button
            className={styles.previewClose}
            type="button"
            onClick={() => setPreviewOpen(false)}
            aria-label="Закрыть просмотр"
          >
            ×
          </button>
          <img loading="lazy" decoding="async"
            className={styles.previewImage}
            src={documentSrc}
            alt={documentAlt}
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}
