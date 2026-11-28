import { asset } from "@/lib/asset";
import { typograf } from "@/lib/typography";
import styles from "./cards.module.css";

export type ProblemPointTone = "default" | "note";

export type ProblemPointProps = Readonly<{
  children: string;
  width?: "hug" | "fill";
  /** «note» — приписка под списком: без маркера и приглушённым цветом. */
  tone?: ProblemPointTone;
  className?: string;
}>;

export function ProblemPoint({
  children,
  width = "hug",
  tone = "default",
  className = ""
}: ProblemPointProps) {
  return (
    <div
      className={`${styles.problemPoint} ${className}`.trim()}
      data-width={width}
      data-tone={tone}
    >
      {tone === "default" ? (
        <img
          className={styles.problemMarker}
          src={asset("/icons/details/problem-point.svg")}
          alt=""
          aria-hidden="true"
        />
      ) : null}
      <span>{typograf(children)}</span>
    </div>
  );
}
