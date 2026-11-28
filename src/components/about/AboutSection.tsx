import { AboutCard } from "./AboutCard";
import styles from "./about.module.css";

export type AboutSectionPlatform = "desktop" | "tablet" | "mobile";

export type AboutSectionProps = Readonly<{
  platform?: AboutSectionPlatform;
  /** Пробрасывается в AboutCard — карточка статично «открытая». */
  forceOpen?: boolean;
  className?: string;
}>;

export function AboutSection({
  platform = "desktop",
  forceOpen = false,
  className = ""
}: AboutSectionProps) {
  return (
    <section
      className={`${styles.container} ${className}`.trim()}
      data-platform={platform}
      data-token-mode={platform}
      data-component="about-container"
      aria-label="Обо мне"
    >
      <AboutCard platform={platform} forceOpen={forceOpen} />
    </section>
  );
}
