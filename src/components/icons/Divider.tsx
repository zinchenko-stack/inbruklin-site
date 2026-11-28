import styles from "./icons.module.css";

export type DividerProps = Readonly<{
  color?: "accent" | "inverse";
  className?: string;
}>;

export function Divider({
  color = "accent",
  className = ""
}: DividerProps) {
  return (
    <span
      aria-hidden="true"
      data-color={color}
      className={`${styles.divider} ${className}`.trim()}
    >
      <svg
        className={styles.dividerLine}
        viewBox="0 0 78 8"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0 4.5S6.324 0 19.5 0s16.338 3 20.554 4.5S46.905 8 58.5 8 78 2 78 2"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>
    </span>
  );
}
