import styles from "./icons.module.css";

export type CaretIconProps = Readonly<{
  direction?: "down" | "up";
  className?: string;
}>;

export function CaretIcon({
  direction = "down",
  className = ""
}: CaretIconProps) {
  return (
    <span
      className={`${styles.caretIcon} ${className}`.trim()}
      data-direction={direction}
      aria-hidden="true"
    />
  );
}
