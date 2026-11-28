import { AboutSection } from "@/components/about";
import { CtaSection } from "@/components/cta";
import { EducationPlaceholder } from "@/components/education";
import { Footer } from "@/components/footer";
import { HeroContent } from "@/components/hero";
import { Navbar, type NavbarItem } from "@/components/navigation";
import { ProblemsSection } from "@/components/problems";
import { PricingSection } from "@/components/pricing";
import { TherapySection } from "@/components/therapy";
import styles from "./page.module.css";

const navItems: readonly NavbarItem[] = [
  { label: "Запросы", href: "#problems" },
  { label: "Подход", href: "#approach" },
  { label: "Образование", href: "#education" },
  { label: "Стоимость", href: "#prices" }
];

// Плашка «Открыта запись на …» в первом экране: в HTML попадает месяц на
// дату сборки, а в браузере он сразу пересчитывается по московскому времени
// (см. liveBookingLabel в Head). Сайт — чистая статика для GitHub Pages:
// Vercel из России обрывает загрузку, а у статики нет серверной перегенерации.

export default function HomePage() {
  return (
    <main className={styles.page}>
      <div className={styles.navDesktop}>
        <Navbar platform="desktop" items={navItems} />
      </div>
      <div className={styles.navTablet}>
        <Navbar platform="tablet" items={navItems} />
      </div>
      <div className={styles.navMobile}>
        <Navbar platform="mobile" width="fill" />
      </div>

      <div data-page-content>
        <section className={styles.home} aria-label="Главный экран">
          <div className={styles.heroDesktop}>
            <HeroContent platform="desktop" />
          </div>
          <div className={styles.heroTablet}>
            <HeroContent platform="tablet" />
          </div>
          <div className={styles.heroMobile}>
            <HeroContent platform="mobile" width="fill" />
          </div>
        </section>

        <div id="about">
          {/* forceOpen — временно, пока дорабатываем анимацию раскрытия. */}
          <div className={styles.aboutDesktop}>
            <AboutSection platform="desktop" forceOpen />
          </div>
          <div className={styles.aboutTablet}>
            <AboutSection platform="tablet" forceOpen />
          </div>
          <div className={styles.aboutMobile}>
            <AboutSection platform="mobile" forceOpen />
          </div>
        </div>

        <div id="problems">
          <div className={styles.problemsDesktop}>
            <ProblemsSection platform="desktop" />
          </div>
          <div className={styles.problemsTablet}>
            <ProblemsSection platform="tablet" />
          </div>
          <div className={styles.problemsMobile}>
            <ProblemsSection platform="mobile" />
          </div>
        </div>

        <div id="approach">
          <div className={styles.therapyDesktop}>
            <TherapySection platform="desktop" />
          </div>
          <div className={styles.therapyTablet}>
            <TherapySection platform="tablet" />
          </div>
          <div className={styles.therapyMobile}>
            <TherapySection platform="mobile" />
          </div>
        </div>

        <div id="education">
          <div className={styles.educationDesktop}>
            <EducationPlaceholder platform="desktop" />
          </div>
          <div className={styles.educationTablet}>
            <EducationPlaceholder platform="tablet" />
          </div>
          <div className={styles.educationMobile}>
            <EducationPlaceholder platform="mobile" />
          </div>
        </div>

        <div id="prices">
          <div className={styles.pricingDesktop}>
            <PricingSection platform="desktop" />
          </div>
          <div className={styles.pricingTablet}>
            <PricingSection platform="tablet" />
          </div>
          <div className={styles.pricingMobile}>
            <PricingSection platform="mobile" />
          </div>
        </div>

        <div id="contact">
          <div className={styles.ctaDesktop}>
            <CtaSection platform="desktop" />
            <Footer platform="desktop" legalHref="/privacy" />
          </div>
          <div className={styles.ctaTablet}>
            <CtaSection platform="tablet" />
            <Footer platform="tablet" legalHref="/privacy" />
          </div>
          <div className={styles.ctaMobile}>
            <CtaSection platform="mobile" />
            <Footer platform="mobile" legalHref="/privacy" />
          </div>
        </div>
      </div>
    </main>
  );
}
