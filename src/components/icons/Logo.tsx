import { asset } from "@/lib/asset";
import styles from "./icons.module.css";

export type LogoProps = Readonly<{
  platform?: "desktop" | "tablet" | "mobile";
  className?: string;
}>;

export function Logo({
  platform = "desktop",
  className = ""
}: LogoProps) {
  const assetPlatform = platform === "mobile" ? "mobile" : "desktop";

  return (
    <span
      className={`${styles.logo} ${className}`.trim()}
      data-platform={platform}
      aria-hidden="true"
    >
      <img
        src={asset(`/brand/inbruklin-logo-${assetPlatform}.svg`)}
        alt=""
      />
    </span>
  );
}
