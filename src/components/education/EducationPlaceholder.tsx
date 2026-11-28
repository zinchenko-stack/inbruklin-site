"use client";

import { asset } from "@/lib/asset";
import { useState } from "react";
import { SegmentedControl } from "@/components/controls";
import { Head } from "@/components/head";
import { Reveal } from "@/components/reveal";
import { EducationDisclosureCard } from "./EducationDisclosureCard";
import styles from "./education.module.css";

const REVEAL_STEP_MS = 70;

export type EducationPlaceholderPlatform = "desktop" | "tablet" | "mobile";

export type EducationPlaceholderProps = Readonly<{
  platform?: EducationPlaceholderPlatform;
  className?: string;
}>;

type EducationTab = "base" | "methods" | "additional";

type EducationItem = Readonly<{
  id: string;
  category: string;
  title: string;
  organization: string;
  year: string;
  logoSrc: string;
  documentSrc: string;
  documentAlt: string;
  documentVariant?: "diploma" | "no-diploma";
  logoFit?: "cover" | "contain";
  documentOrientation?: "landscape" | "portrait";
}>;

const tabs = [
  { label: "Основное", value: "base" },
  { label: "Методы", value: "methods" },
  { label: "Дополнительно", value: "additional" }
] as const;

/**
 * Год начала обучения как число для сортировки. Продолжающееся обучение
 * («2026–н.в.») считаем чуть более свежим, чем завершённое в том же году.
 */
function startYear(year: string): number {
  return Number(year.slice(0, 4)) + (year.includes("н.в.") ? 0.5 : 0);
}

/**
 * От свежих к старым. Сортировка стабильная, поэтому записи одного года
 * сохраняют тот порядок, в котором перечислены ниже, — этим и разводятся
 * два тренинга Practicâ 2026 года.
 */
function byRecency(
  items: readonly EducationItem[]
): readonly EducationItem[] {
  return [...items].sort((a, b) => startYear(b.year) - startYear(a.year));
}

const educationItems: Record<EducationTab, readonly EducationItem[]> = {
  base: byRecency([
    {
      id: "counselling",
      category: "Профессиональная переподготовка",
      title: "Мастерство психологического консультирования",
      organization: "Онлайн-институт психологии «Психодемия»",
      year: "2023–2024",
      logoSrc: asset("/education/logo-psychodemia.png"),
      documentSrc: asset("/education/diploma-counselling.jpg"),
      documentAlt:
        "Диплом о профессиональной переподготовке по программе Мастерство психологического консультирования"
    },
    {
      id: "consultative-psychology",
      category: "Магистратура",
      title: "Консультативная психология",
      organization: "Московский международный университет",
      year: "2025–н.в.",
      logoSrc: asset("/education/logo-mmu.png"),
      documentSrc: asset("/education/no-diploma.png"),
      documentAlt: "Обучение продолжается, диплом пока не выдан",
      documentVariant: "no-diploma"
    },
    {
      id: "clinical-psychology",
      category: "Профессиональная переподготовка",
      title: "Клиническая психология",
      organization: "Онлайн-институт психологии «Психодемия»",
      year: "2026–н.в.",
      logoSrc: asset("/education/logo-psychodemia.png"),
      documentSrc: asset("/education/no-diploma.png"),
      documentAlt: "Обучение продолжается, диплом пока не выдан",
      documentVariant: "no-diploma"
    },
    {
      id: "conflictology",
      category: "Бакалавриат",
      title: "Конфликтология",
      organization:
        "Санкт-Петербургский гуманитарный университет профсоюзов",
      year: "2019–2023",
      logoSrc: asset("/education/logo-spbgup.png"),
      documentSrc: asset("/education/diploma-conflictology.jpg"),
      documentAlt: "Диплом бакалавра по направлению Конфликтология"
    }
  ]),
  methods: byRecency([
    {
      id: "isst-cptsd",
      category: "Воркшоп ISST",
      title: "СТ: Работа с КПТСР и тяжёлой детской травмой",
      organization: "Московский институт схема-терапии",
      year: "2026",
      logoSrc: asset("/education/logo-mist.png"),
      documentSrc: asset("/education/certificate-cptsd.jpg"),
      documentOrientation: "portrait",
      documentAlt:
        "Сертификат ISST об участии в воркшопе по схема-терапии КПТСР и тяжёлой детской травмы"
    },
    {
      id: "isst-chronic-depression",
      category: "Воркшоп ISST",
      title: "СТ: Работа с хронической депрессией",
      organization: "Московский институт схема-терапии",
      year: "2026",
      logoSrc: asset("/education/logo-mist.png"),
      documentSrc: asset("/education/certificate-chronic-depression.jpg"),
      documentOrientation: "portrait",
      documentAlt:
        "Сертификат ISST об участии в воркшопе по схема-терапии хронической депрессии"
    },
    {
      id: "schema-therapy",
      category: "Повышение квалификации",
      title: "Схема-терапия",
      organization: "Онлайн-институт психологии «Психодемия»",
      year: "2025",
      logoSrc: asset("/education/logo-psychodemia.png"),
      documentSrc: asset("/education/diploma-schema.jpg"),
      documentAlt: "Удостоверение о повышении квалификации по схема-терапии"
    },
    {
      id: "rescripting",
      category: "Практический тренинг",
      title: "Рескриптинг: теория и практика",
      organization: "Practicâ",
      year: "2026",
      logoSrc: asset("/education/logo-practica.png"),
      logoFit: "contain",
      documentSrc: asset("/education/certificate-rescripting.jpg"),
      documentAlt: "Сертификат о прохождении практического тренинга"
    },
    {
      id: "deliberate-practice",
      category: "Практический тренинг",
      title: "Преднамеренная практика в схематерапии",
      organization: "Practicâ",
      year: "2026",
      logoSrc: asset("/education/logo-practica.png"),
      logoFit: "contain",
      documentSrc: asset("/education/certificate-deliberate-practice.jpg"),
      documentAlt: "Сертификат о прохождении практического тренинга"
    },
    {
      id: "cbt",
      category: "Повышение квалификации",
      title: "Когнитивно-поведенческая терапия",
      organization: "Онлайн-институт психологии «Психодемия»",
      year: "2024",
      logoSrc: asset("/education/logo-psychodemia.png"),
      documentSrc: asset("/education/diploma-cbt.jpg"),
      documentAlt:
        "Удостоверение о повышении квалификации по когнитивно-поведенческой терапии"
    }
  ]),
  additional: byRecency([
    {
      id: "psychiatry",
      category: "Практический курс",
      title: "Психиатрия для психологов",
      organization: "Школа «Чистые когниции»",
      year: "2024",
      logoSrc: asset("/education/logo-clean-cognitions.png"),
      documentSrc: asset("/education/certificate-psychiatry.jpg"),
      documentAlt: "Сертификат о прохождении курса Психиатрия для психологов"
    },
    {
      id: "emotions",
      category: "Семинары для психологов",
      title: "Осознавая эмоции",
      organization: "Школа «Life Practic»",
      year: "2024",
      logoSrc: asset("/education/logo-life-practic.png"),
      documentSrc: asset("/education/certificate-emotions.png"),
      documentAlt: "Сертификат об участии в семинарах Осознавая эмоции"
    },
    {
      id: "relationships",
      category: "Мини-курс",
      title: "Этапы развития отношений и страхи в паре",
      organization: "Школа «Life Practic»",
      year: "2024",
      logoSrc: asset("/education/logo-life-practic.png"),
      documentSrc: asset("/education/certificate-relationships.png"),
      documentAlt:
        "Сертификат о прохождении мини-курса об этапах развития отношений"
    }
  ])
};

export function EducationPlaceholder({
  platform = "desktop",
  className = ""
}: EducationPlaceholderProps) {
  const [activeTab, setActiveTab] = useState<EducationTab>("base");
  const [openCardId, setOpenCardId] = useState<string | null>(null);

  function selectTab(value: string) {
    setActiveTab(value as EducationTab);
    setOpenCardId(null);
  }

  return (
    <section
      className={`${styles.section} ${className}`.trim()}
      data-platform={platform}
      data-token-mode={platform}
      aria-label="Документы об образовании"
    >
      <Head
        className={styles.head}
        platform={platform}
        size="m"
        headingLevel="h2"
        anchorFocus
        label="ДОКУМЕНТЫ"
        title="Образование и квалификация"
      />

      <SegmentedControl
        className={styles.segmented}
        items={tabs}
        value={activeTab}
        onValueChange={selectTab}
        ariaLabel="Категория документов об образовании"
      />

      <div
        key={activeTab}
        className={styles.educationList}
        role="tabpanel"
      >
        {educationItems[activeTab].map((item, index) => (
          <Reveal key={item.id} delay={index * REVEAL_STEP_MS}>
            <EducationDisclosureCard
              category={item.category}
              title={item.title}
              organization={item.organization}
              year={item.year}
              logoSrc={item.logoSrc}
              logoFit={item.logoFit}
              documentSrc={item.documentSrc}
              documentAlt={item.documentAlt}
              documentVariant={item.documentVariant}
              documentOrientation={item.documentOrientation}
              open={openCardId === item.id}
              onOpenChange={(open) => setOpenCardId(open ? item.id : null)}
            />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
