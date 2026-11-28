"use client";

import { useEffect, useState } from "react";
import { Tag } from "@/components/tags";
import { typograf } from "@/lib/typography";
import styles from "./education.module.css";

export type EducationDocumentCardProps = Readonly<{
  organization: string;
  title: string;
  qualification: string;
  year: string;
  logoSrc: string;
  documentSrc: string;
  documentAlt: string;
  className?: string;
}>;

export function EducationDocumentCard({
  organization,
  title,
  qualification,
  year,
  logoSrc,
  documentSrc,
  documentAlt,
  className = ""
}: EducationDocumentCardProps) {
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
      <article className={`${styles.documentCard} ${className}`.trim()}>
        <div className={styles.documentHead}>
          <span className={styles.logoContainer}>
            <img loading="lazy" decoding="async" className={styles.educationLogo} src={logoSrc} alt="" />
          </span>

          <div className={styles.documentText}>
            <p className={styles.organization}>{typograf(organization)}</p>
            <h3 className={styles.documentTitle}>{typograf(title)}</h3>
            <p className={styles.qualification}>{typograf(qualification)}</p>
          </div>

          <Tag className={styles.yearTag} color="accent">
            {year}
          </Tag>
        </div>

        <button
          className={styles.documentPreview}
          type="button"
          onClick={() => setPreviewOpen(true)}
          aria-label={`Увеличить документ: ${documentAlt}`}
        >
          <img loading="lazy" decoding="async" className={styles.documentImage} src={documentSrc} alt={documentAlt} />
        </button>
      </article>

      {previewOpen && (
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
