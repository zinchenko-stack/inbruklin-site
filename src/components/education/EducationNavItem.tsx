import { asset } from "@/lib/asset";
import { typograf } from "@/lib/typography";
import styles from "./education.module.css";

export type EducationNavItemProps = Readonly<{
  title: string;
  description: string;
  active?: boolean;
  className?: string;
}>;

export function EducationNavItem({
  title,
  description,
  active = false,
  className = ""
}: EducationNavItemProps) {
  return (
    <div
      className={`${styles.navItem} ${className}`.trim()}
      data-active={active ? "yes" : "no"}
    >
      {active && (
        <img
          className={styles.activeLine}
          src={asset("/education/active-line.svg")}
          alt=""
          aria-hidden="true"
        />
      )}
      <p className={styles.navTitle}>{typograf(title)}</p>
      <p className={styles.navDescription}>{typograf(description)}</p>
    </div>
  );
}
