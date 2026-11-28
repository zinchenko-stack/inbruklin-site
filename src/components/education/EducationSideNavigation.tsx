import { EducationNavItem } from "./EducationNavItem";
import styles from "./education.module.css";

export type EducationNavigationItem = Readonly<{
  id: string;
  title: string;
  description: string;
}>;

export type EducationSideNavigationProps = Readonly<{
  activeId?: string;
  className?: string;
}>;

const primaryItems: readonly EducationNavigationItem[] = [
  {
    id: "counselling",
    title: "Мастерство психологического консультирования",
    description: "Профессиональная переподготовка"
  },
  {
    id: "schema",
    title: "Схема-терапия",
    description: "Повышение квалификации"
  },
  {
    id: "cbt",
    title: "Когнитивно-поведенческая терапия",
    description: "Повышение квалификации"
  },
  {
    id: "conflictology",
    title: "Конфликтология",
    description: "Бакалавриат"
  }
];

const secondaryItems: readonly EducationNavigationItem[] = [
  {
    id: "additional",
    title: "Дополнительное образование",
    description: "Сертификаты"
  }
];

export function EducationSideNavigation({
  activeId = "counselling",
  className = ""
}: EducationSideNavigationProps) {
  return (
    <nav
      className={`${styles.sideNavigation} ${className}`.trim()}
      aria-label="Документы об образовании"
    >
      <div className={styles.sideCard}>
        {primaryItems.map((item) => (
          <EducationNavItem
            key={item.id}
            title={item.title}
            description={item.description}
            active={item.id === activeId}
          />
        ))}
      </div>

      <div className={styles.sideCard}>
        {secondaryItems.map((item) => (
          <EducationNavItem
            key={item.id}
            title={item.title}
            description={item.description}
            active={item.id === activeId}
          />
        ))}
      </div>
    </nav>
  );
}
