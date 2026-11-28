"use client";

import { useState } from "react";
import { Tab } from "./Tab";
import styles from "./controls.module.css";

export type SegmentedControlItem = Readonly<{
  label: string;
  value: string;
}>;

export type SegmentedControlProps = Readonly<{
  items: readonly SegmentedControlItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  ariaLabel?: string;
  className?: string;
}>;

export function SegmentedControl({
  items,
  value,
  defaultValue,
  onValueChange,
  ariaLabel = "Выбор варианта",
  className = ""
}: SegmentedControlProps) {
  const fallbackValue = defaultValue ?? items[0]?.value ?? "";
  const [internalValue, setInternalValue] = useState(fallbackValue);
  const selectedValue = value ?? internalValue;

  function select(nextValue: string) {
    if (value === undefined) {
      setInternalValue(nextValue);
    }

    onValueChange?.(nextValue);
  }

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={`${styles.segmented} ${className}`.trim()}
    >
      {items.map((item) => (
        <Tab
          key={item.value}
          active={selectedValue === item.value}
          onClick={() => select(item.value)}
        >
          {item.label}
        </Tab>
      ))}
    </div>
  );
}
