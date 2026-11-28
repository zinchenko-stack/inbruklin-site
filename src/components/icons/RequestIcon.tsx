import { asset } from "@/lib/asset";
import type { CSSProperties } from "react";
import styles from "./icons.module.css";

export type RequestIconType =
  | "anxiety"
  | "self-criticism"
  | "burnout"
  | "relationships"
  | "separation"
  | "crisis"
  | "another specialist"
  | "flower"
  | "meeting"
  | "hour-session";

export type RequestIconProps = Readonly<{
  type?: RequestIconType;
  size?: 44 | 60 | 72 | number;
  className?: string;
  decorative?: boolean;
  label?: string;
}>;

type IconLayer = Readonly<{
  src: string;
  className: string;
}>;

const layers: Record<RequestIconType, readonly IconLayer[]> = {
  anxiety: [
    { src: asset("/icons/request/anxiety.svg"), className: styles.anxiety }
  ],
  "self-criticism": [
    {
      src: asset("/icons/request/self-criticism.svg"),
      className: styles.selfCriticism
    }
  ],
  burnout: [
    { src: asset("/icons/request/burnout.svg"), className: styles.burnout }
  ],
  relationships: [
    {
      src: asset("/icons/request/relationships.svg"),
      className: styles.relationships
    }
  ],
  separation: [
    {
      src: asset("/icons/request/separation-left.svg"),
      className: styles.separationLeft
    },
    {
      src: asset("/icons/request/separation-right.svg"),
      className: styles.separationRight
    },
    {
      src: asset("/icons/request/separation-center.svg"),
      className: styles.separationCenter
    }
  ],
  crisis: [
    {
      src: asset("/icons/request/crisis-main.svg"),
      className: styles.crisisMain
    },
    {
      src: asset("/icons/request/crisis-detail-1.svg"),
      className: styles.crisisDetailOne
    },
    {
      src: asset("/icons/request/crisis-detail-2.svg"),
      className: styles.crisisDetailTwo
    },
    {
      src: asset("/icons/request/crisis-detail-3.svg"),
      className: styles.crisisDetailThree
    }
  ],
  "another specialist": [
    {
      src: asset("/icons/request/another-specialist-main.svg"),
      className: styles.anotherSpecialistMain
    },
    {
      src: asset("/icons/request/another-specialist-detail.svg"),
      className: styles.anotherSpecialistDetail
    }
  ],
  flower: [
    { src: asset("/icons/request/flower.svg"), className: styles.flower }
  ],
  meeting: [
    { src: asset("/icons/request/meeting.svg"), className: styles.meeting }
  ],
  "hour-session": [
    {
      src: asset("/icons/request/hour-session.svg"),
      className: styles.hourSession
    }
  ]
};

export function RequestIcon({
  type = "anxiety",
  size = 44,
  className = "",
  decorative = true,
  label
}: RequestIconProps) {
  return (
    <span
      className={`${styles.requestIcon} ${className}`.trim()}
      role={decorative ? undefined : "img"}
      aria-hidden={decorative || undefined}
      aria-label={decorative ? undefined : label ?? type}
      data-type={type}
      data-size={size}
      style={
        {
          "--request-icon-size": `${size}px`
        } as CSSProperties
      }
    >
      {layers[type].map((layer) => (
        <span
          key={layer.src}
          className={`${styles.requestIconLayer} ${layer.className}`}
        >
          <span
            className={styles.requestIconVector}
            style={
              {
                "--icon-mask": `url("${layer.src}")`
              } as CSSProperties
            }
          />
        </span>
      ))}
    </span>
  );
}
