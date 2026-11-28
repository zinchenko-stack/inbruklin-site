import { NumCard } from "@/components/cards";
import { Head } from "@/components/head";
import { Reveal } from "@/components/reveal";
import styles from "./therapy.module.css";

// Параметры под «framer-style» появление: больший сдвиг и длительность,
// заметнее «солидный» прогресс анимации, чем у problem/edu карточек.
const FRAMER_STYLE = { duration: 700, distance: 24 } as const;
const STAGE_STEP_MS = 120;

export type TherapySectionPlatform = "desktop" | "tablet" | "mobile";

export type TherapySectionProps = Readonly<{
  platform?: TherapySectionPlatform;
  className?: string;
}>;

const stages = [
  {
    number: 1,
    title: "Знакомство",
    description:
      "Первая встреча помогает понять, комфортно ли нам работать вместе. Мы обсуждаем ваш запрос, ожидания от терапии и то, как я работаю. Для меня важно, чтобы между клиентом и терапевтом складывался безопасный и доверительный контакт."
  },
  {
    number: 2,
    title: "Как проходит работа",
    description:
      "Первые встречи помогают подробнее разобраться в запросе, выделить основные трудности и сформулировать цели терапии. В процессе я использую виртуальную доску: мы фиксируем важные мысли, реакции, связи между ситуациями, эмоциями и поведением, собираем схемы и карты, к которым можно возвращаться дальше. Это помогает видеть общую картину и замечать изменения по ходу терапии."
  },
  {
    number: 3,
    title: "Практики в терапии",
    description:
      "В работе я использую разные терапевтические практики в зависимости от запроса и того, над чем мы работаем в конкретный момент. Это может быть когнитивная работа, работа с воображением, эмоциональными переживаниями и другими способами лучше понять и постепенно изменить привычные реакции."
  },
  {
    number: 4,
    title: "Домашняя работа",
    description:
      "Домашние задания — важная часть терапии. Они помогают переносить то, что мы замечаем и прорабатываем на сессиях, в повседневную жизнь, закреплять новые способы реагирования и постепенно видеть изменения не только во время встреч, но и за их пределами."
  }
] as const;

export function TherapySection({
  platform = "desktop",
  className = ""
}: TherapySectionProps) {
  return (
    <section
      className={`${styles.section} ${className}`.trim()}
      data-platform={platform}
      data-token-mode={platform}
      aria-label="Как проходит наша работа"
    >
      <Head
        className={styles.head}
        platform={platform}
        size="m"
        headingLevel="h2"
        anchorFocus
        label="ПОДХОД"
        title="Как проходит наша работа"
      />

      <div className={styles.cardsContainer}>
        <div className={styles.cards}>
          {stages.map((stage, index) => (
            <Reveal
              key={stage.number}
              delay={index * STAGE_STEP_MS}
              duration={FRAMER_STYLE.duration}
              distance={FRAMER_STYLE.distance}
            >
              <NumCard
                platform={platform}
                variant="therapy"
                number={stage.number}
                title={stage.title}
                description={stage.description}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
