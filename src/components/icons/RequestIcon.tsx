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
    { src: "/icons/request/anxiety.svg", className: styles.anxiety }
  ],
  "self-criticism": [
    {
      src: "/icons/request/self-criticism.svg",
      className: styles.selfCriticism
    }
  ],
  burnout: [
    { src: "/icons/request/burnout.svg", className: styles.burnout }
  ],
  relationships: [
    {
      src: "/icons/request/relationships.svg",
      className: styles.relationships
    }
  ],
  separation: [
    {
      src: "/icons/request/separation-left.svg",
      className: styles.separationLeft
    },
    {
      src: "/icons/request/separation-right.svg",
      className: styles.separationRight
    },
    {
      src: "/icons/request/separation-center.svg",
      className: styles.separationCenter
    }
  ],
  crisis: [
    {
      src: "/icons/request/crisis-main.svg",
      className: styles.crisisMain
    },
    {
      src: "/icons/request/crisis-detail-1.svg",
      className: styles.crisisDetailOne
    },
    {
      src: "/icons/request/crisis-detail-2.svg",
      className: styles.crisisDetailTwo
    },
    {
      src: "/icons/request/crisis-detail-3.svg",
      className: styles.crisisDetailThree
    }
  ],
  "another specialist": [
    {
      src: "/icons/request/another-specialist-main.svg",
      className: styles.anotherSpecialistMain
    },
    {
      src: "/icons/request/another-specialist-detail.svg",
      className: styles.anotherSpecialistDetail
    }
  ],
  flower: [
    { src: "/icons/request/flower.svg", className: styles.flower }
  ],
  meeting: [
    { src: "/icons/request/meeting.svg", className: styles.meeting }
  ],
  "hour-session": [
    {
      src: "/icons/request/hour-session.svg",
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
