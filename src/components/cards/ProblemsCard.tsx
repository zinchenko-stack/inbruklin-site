import { RequestIcon, type RequestIconType } from "@/components/icons";
import { typograf } from "@/lib/typography";
import { DisclosureCard } from "./DisclosureCard";
import { ProblemPoint } from "./ProblemPoint";
import styles from "./cards.module.css";

export type ProblemsCardProps = Readonly<{
  title: string;
  points: readonly string[];
  /** Приписка под списком — без маркера и приглушённым цветом. */
  note?: string;
  icon?: RequestIconType;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
}>;

export function ProblemsCard({
  title,
  points,
  note,
  icon = "anxiety",
  open,
  defaultOpen = false,
  onOpenChange,
  className = ""
}: ProblemsCardProps) {
  return (
    <DisclosureCard
      className={className}
      headClassName={styles.problemsHead}
      contentClassName={styles.problemsList}
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
      header={
        <>
          <RequestIcon type={icon} size={40} />
          <span className={styles.problemsTitle}>{typograf(title)}</span>
        </>
      }
    >
      {points.map((point, index) => (
        <ProblemPoint key={`${point}-${index}`} width="fill">
          {point}
        </ProblemPoint>
      ))}

      {note ? (
        <ProblemPoint width="fill" tone="note">
          {note}
        </ProblemPoint>
      ) : null}
    </DisclosureCard>
  );
}
