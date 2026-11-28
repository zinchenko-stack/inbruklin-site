import styles from "./icons.module.css";

export type PulseCircleProps = Readonly<{
  className?: string;
}>;

export function PulseCircle({ className = "" }: PulseCircleProps) {
  return (
    <span
      aria-hidden="true"
      className={`${styles.pulseCircle} ${className}`.trim()}
    />
  );
}
