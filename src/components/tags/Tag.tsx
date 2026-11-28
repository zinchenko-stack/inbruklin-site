import { PulseCircle } from "@/components/icons";
import styles from "./tags.module.css";

export type TagProps = Readonly<{
  children: string;
  color?: "default" | "accent";
  pulse?: boolean;
  anchorFocus?: boolean;
  className?: string;
}>;

export function Tag({
  children,
  color = "default",
  pulse = false,
  anchorFocus = false,
  className = ""
}: TagProps) {
  return (
    <span
      className={`${styles.tag} ${className}`.trim()}
      data-color={color}
      data-pulse={pulse ? "yes" : "no"}
      data-anchor-focus={anchorFocus || undefined}
    >
      {color === "accent" && pulse && <PulseCircle />}
      {children}
    </span>
  );
}
