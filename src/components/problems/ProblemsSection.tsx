"use client";

import { useState } from "react";
import { ProblemsCard } from "@/components/cards";
import { Head } from "@/components/head";
import { Divider, type RequestIconType } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import styles from "./problems-section.module.css";

const REVEAL_STEP_MS = 70;

export type ProblemsSectionPlatform = "desktop" | "tablet" | "mobile";

type Problem = Readonly<{
  title: string;
  icon: RequestIconType;
  points: readonly string[];
  note?: string;
}>;

export type ProblemsSectionProps = Readonly<{
  platform?: ProblemsSectionPlatform;
  className?: string;
}>;

const primaryProblems: readonly Problem[] = [
  {
    title: "Тревога и страхи",
    icon: "anxiety",
    points: [
      "Генерализованное тревожное расстройство (ГТР)",
      "Панические атаки и паническое расстройство",
      "Социальная тревога",
      "Фобии",
      "Постоянное напряжение и ожидание плохого",
      "Избегание ситуаций из-за тревоги"
    ]
  },
  {
    title: "Депрессивные состояния",
    icon: "separation",
    points: [
      "Сниженное настроение",
      "Апатия и потеря интереса",
      "Ощущение бессмысленности",
      "Хроническая усталость",
      "Чувство вины и бесполезности",
      "Депрессивные эпизоды и рекуррентная депрессия"
    ]
  },
  {
    title: "Отношение к себе",
    icon: "self-criticism",
    points: [
      "Низкая самооценка",
      "Сильная самокритика",
      "Чувство «со мной что-то не так»",
      "Стыд и чувство вины",
      "Перфекционизм и завышенные требования к себе",
      "Зависимость от чужой оценки",
      "Трудности с принятием своих ошибок и ограничений"
    ]
  },
  {
    title: "Отношения и повторяющиеся сценарии",
    icon: "relationships",
    points: [
      "Повторяются похожие болезненные отношения",
      "Сложно доверять и сближаться",
      "Страх отвержения или одиночества",
      "Сложно говорить о своих желаниях и потребностях",
      "Трудно отказывать и отстаивать себя",
      "Конфликты и трудности в близких отношениях",
      "Болезненные расставания"
    ]
  },
  {
    title: "Расстройства личности и устойчивые паттерны",
    icon: "crisis",
    points: [
      "Пограничное расстройство личности",
      "Избегающие паттерны",
      "Нестабильная самооценка",
      "Трудности с эмоциональной регуляцией",
      "Повторяющиеся способы строить отношения, которые причиняют боль"
    ]
  },
  {
    title: "Стресс и выгорание",
    icon: "burnout",
    points: [
      "Эмоциональное истощение",
      "Трудоголизм",
      "Хроническое напряжение",
      "Потеря мотивации",
      "Невозможность отдыхать без чувства вины"
    ]
  }
];

const referralProblem: Problem = {
  title: "С какими запросами я не работаю",
  icon: "another specialist",
  points: [
    "Расстройства пищевого поведения (РПП)",
    "Посттравматические расстройства (ПТСР, КПТСР)",
    "Зависимости от алкоголя и других веществ",
    "Расстройства личности без поддержки психиатра",
    "Актуальные суицидальные намерения и самоповреждение",
    "Дети и подростки (до 18 лет)"
  ],
  note: "Помогу найти подходящего специалиста"
};

export function ProblemsSection({
  platform = "desktop",
  className = ""
}: ProblemsSectionProps) {
  const [openCardTitle, setOpenCardTitle] = useState<string | null>(null);

  const renderCard = (problem: Problem, index: number) => (
    <Reveal key={problem.title} delay={index * REVEAL_STEP_MS}>
      <ProblemsCard
        title={problem.title}
        icon={problem.icon}
        points={problem.points}
        open={openCardTitle === problem.title}
        onOpenChange={(open) => setOpenCardTitle(open ? problem.title : null)}
      />
    </Reveal>
  );

  return (
    <section
      className={`${styles.section} ${className}`.trim()}
      data-platform={platform}
      data-token-mode={platform}
      aria-label="С чем я могу помочь"
    >
      <div className={styles.content}>
        <Head
          className={styles.head}
          platform={platform}
          size="m"
          headingLevel="h2"
          anchorFocus
          label="ЗАПРОСЫ"
          title="С чем я могу помочь"
        />

        <div className={styles.list}>
          {platform === "desktop" ? (
            // Две независимые колонки: раскрытая карточка растит только свою
            // колонку, соседняя не растягивается. Визуально порядок по рядам: 1|2, 3|4, 5|6.
            <div className={styles.columns}>
              {[0, 1].map((column) => (
                <div key={column} className={styles.column}>
                  {primaryProblems.map((problem, index) =>
                    index % 2 === column ? renderCard(problem, index) : null
                  )}
                </div>
              ))}
            </div>
          ) : (
            primaryProblems.map(renderCard)
          )}

          <Divider className={styles.divider} />

          <Reveal delay={primaryProblems.length * REVEAL_STEP_MS}>
            <ProblemsCard
              title={referralProblem.title}
              icon={referralProblem.icon}
              points={referralProblem.points}
              note={referralProblem.note}
              open={openCardTitle === referralProblem.title}
              onOpenChange={(open) =>
                setOpenCardTitle(open ? referralProblem.title : null)
              }
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
