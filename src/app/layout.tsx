import type { Metadata } from "next";
import type { ReactNode } from "react";
import { YandexMetrica } from "@/components/analytics";
import { CookieConsent } from "@/components/cookie-consent";
import "./globals.css";

const SITE_URL = "https://inbruklin.ru";
const SITE_TITLE = "Психолог Инна Коробейникова — онлайн-консультации";
const SITE_DESCRIPTION =
  "Инна Коробейникова — практикующий психолог. Онлайн-консультации для взрослых: тревожность, выгорание, отношения, поиск опоры. Запись на консультацию.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // GitHub Pages не отдаёт заголовок Referrer-Policy — дублируем метатегом.
  referrer: "strict-origin-when-cross-origin",
  title: {
    default: SITE_TITLE,
    template: "%s — Инна Коробейникова"
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "психолог",
    "психолог онлайн",
    "онлайн психолог",
    "консультация психолога",
    "онлайн консультация психолога",
    "бесплатная консультация психолога",
    "пробная консультация психолога",
    "запись к психологу",
    "клинический психолог",
    "практикующий психолог",
    "психотерапия онлайн",
    "схема-терапевт",
    "когнитивно-поведенческая терапия"
  ],
  authors: [{ name: "Коробейникова Инна Михайловна" }],
  creator: "Коробейникова Инна Михайловна",
  alternates: {
    canonical: "/"
  },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: SITE_URL,
    siteName: "Инна Коробейникова — психолог",
    title: "Инна Коробейникова — психолог",
    description: SITE_DESCRIPTION
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  }
};

type RootLayoutProps = Readonly<{
  children: ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="ru">
      <body>
        {children}
        <CookieConsent policyHref="/privacy#cookies" />
        <YandexMetrica />
      </body>
    </html>
  );
}
