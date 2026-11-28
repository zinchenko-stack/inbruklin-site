import type { Metadata } from "next";
import { typograf } from "@/lib/typography";
import styles from "./privacy.module.css";

export const metadata: Metadata = {
  title: "Политика конфиденциальности",
  description:
    "Политика в отношении обработки персональных данных на сайте."
};

export default function PrivacyPage() {
  return (
    <main className={styles.page}>
      <article className={styles.container}>
        <a className={styles.back} href="/">
          {typograf("← На главную")}
        </a>

        <h1 className={`type-head-h2 ${styles.title}`}>
          {typograf("Политика конфиденциальности")}
        </h1>
        <p className={styles.meta}>
          {typograf("Редакция от 7 июня 2026")}
        </p>

        <section className={styles.section}>
          <h2 className={`type-head-h4 ${styles.heading}`}>
            {typograf("1. Общие положения")}
          </h2>
          <p className={`type-text-t2 ${styles.text}`}>
            {typograf(
              "Настоящая Политика определяет порядок обработки персональных данных и меры по обеспечению их безопасности, предпринимаемые оператором (далее — Оператор), в соответствии с Федеральным законом от 27.07.2006 № 152-ФЗ «О персональных данных»."
            )}
          </p>
          <p className={`type-text-t2 ${styles.text}`}>
            {typograf(
              "Используя сайт inbruklin.ru (далее — Сайт), пользователь подтверждает согласие с условиями настоящей Политики."
            )}
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={`type-head-h4 ${styles.heading}`}>
            {typograf("2. Оператор")}
          </h2>
          <ul className={`type-text-t2 ${styles.list}`}>
            <li>{typograf("Оператор: Коробейникова Инна Михайловна")}</li>
            <li>
              {typograf(
                "Статус: самозанятая, плательщик налога на профессиональный доход (НПД)"
              )}
            </li>
            <li>{typograf("ИНН: 660701109201")}</li>
            <li>
              {typograf("Электронная почта для обращений:")}{" "}
              <a
                className={styles.inlineLink}
                href="mailto:duffsaint888@protonmail.com"
              >
                duffsaint888@protonmail.com
              </a>
            </li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2 className={`type-head-h4 ${styles.heading}`}>
            {typograf("3. Какие данные обрабатываются")}
          </h2>
          <p className={`type-text-t2 ${styles.text}`}>
            {typograf(
              "Сайт не содержит форм регистрации или заказа и не запрашивает контактные данные посетителей. При использовании Сайта могут обрабатываться:"
            )}
          </p>
          <ul className={`type-text-t2 ${styles.list}`}>
            <li>
              {typograf(
                "технические данные, автоматически передаваемые браузером: IP-адрес, сведения об устройстве и браузере, источник перехода, действия на Сайте;"
              )}
            </li>
            <li>
              {typograf(
                "файлы cookie, идентификаторы и статистические данные сервисов веб-аналитики Яндекс.Метрика и VK Pixel."
              )}
            </li>
          </ul>
          <p className={`type-text-t2 ${styles.text}`}>
            {typograf(
              "При переходе по кнопке «Написать в Telegram» дальнейшее общение происходит в мессенджере Telegram, и предоставляемые там данные обрабатываются в соответствии с условиями Telegram."
            )}
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={`type-head-h4 ${styles.heading}`}>
            {typograf("4. Цели обработки")}
          </h2>
          <ul className={`type-text-t2 ${styles.list}`}>
            <li>{typograf("обеспечение работы и улучшение Сайта;")}</li>
            <li>{typograf("сбор обезличенной статистики посещений;")}</li>
            <li>
              {typograf(
                "обработка обращений, поступивших от пользователя по указанным каналам связи."
              )}
            </li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2 className={`type-head-h4 ${styles.heading}`}>
            {typograf("5. Правовые основания")}
          </h2>
          <p className={`type-text-t2 ${styles.text}`}>
            {typograf(
              "Обработка осуществляется на основании согласия пользователя, выражаемого фактом использования Сайта, а также на основании законных интересов Оператора по обеспечению работы Сайта."
            )}
          </p>
        </section>

        <section className={styles.section} id="cookies">
          <h2 className={`type-head-h4 ${styles.heading}`}>
            {typograf("6. Файлы cookie и аналитика")}
          </h2>
          <p className={`type-text-t2 ${styles.text}`}>
            {typograf(
              "Сайт использует необходимые и аналитические cookie. Необходимые cookie обеспечивают корректную работу Сайта и сохранение выбранных пользователем настроек. Аналитические cookie помогают оценивать посещаемость, действия пользователей и эффективность продвижения."
            )}
          </p>
          <p className={`type-text-t2 ${styles.text}`}>
            {typograf(
              "Для аналитики могут использоваться сервисы Яндекс.Метрика и VK Pixel. Они могут получать IP-адрес, сведения об устройстве и браузере, источник перехода, посещённые страницы и совершённые на Сайте действия. Дополнительно в Яндекс.Метрике включены модули «Карта кликов», «Точный показатель отказов» и «Вебвизор» — последний записывает обезличенные действия посетителя на странице (движения курсора, клики, прокрутку). Обработка этих сведений осуществляется также в соответствии с документами соответствующих сервисов."
            )}
          </p>
          <p className={`type-text-t2 ${styles.text}`}>
            {typograf(
              "Пользователь может ограничить или отключить использование cookie, а также удалить ранее сохранённые cookie в настройках браузера. После отключения cookie отдельные функции Сайта могут работать некорректно. Продолжая использовать Сайт после показа уведомления, пользователь соглашается с использованием cookie в соответствии с настоящей Политикой."
            )}
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={`type-head-h4 ${styles.heading}`}>
            {typograf("7. Передача и хранение данных")}
          </h2>
          <p className={`type-text-t2 ${styles.text}`}>
            {typograf(
              "Оператор не продаёт персональные данные. Для обеспечения работы Сайта, анализа посещаемости, оценки эффективности продвижения и связи с пользователями Оператор может привлекать поставщиков аналитических и коммуникационных сервисов, включая Яндекс.Метрику, VK Pixel и Telegram. Такие сервисы получают только сведения, необходимые для соответствующей цели, и обрабатывают их на условиях собственных документов. Данные хранятся не дольше, чем этого требуют цели обработки или законодательство."
            )}
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={`type-head-h4 ${styles.heading}`}>
            {typograf("8. Меры защиты")}
          </h2>
          <p className={`type-text-t2 ${styles.text}`}>
            {typograf(
              "Оператор принимает необходимые правовые, организационные и технические меры для защиты персональных данных от неправомерного доступа, изменения, раскрытия, блокирования, копирования, предоставления, распространения и иных неправомерных действий. Доступ к данным ограничивается лицами, которым он необходим для достижения целей обработки."
            )}
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={`type-head-h4 ${styles.heading}`}>
            {typograf("9. Права пользователя")}
          </h2>
          <p className={`type-text-t2 ${styles.text}`}>
            {typograf(
              "Пользователь вправе получить информацию об обработке своих данных, потребовать их уточнения, блокирования или удаления, а также отозвать согласие, направив обращение на электронную почту"
            )}{" "}
            <a
              className={styles.inlineLink}
              href="mailto:duffsaint888@protonmail.com"
            >
              duffsaint888@protonmail.com
            </a>
            .
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={`type-head-h4 ${styles.heading}`}>
            {typograf("10. Изменения Политики")}
          </h2>
          <p className={`type-text-t2 ${styles.text}`}>
            {typograf(
              "Оператор вправе изменять настоящую Политику. Актуальная редакция всегда размещена на этой странице."
            )}
          </p>
        </section>

      </article>
    </main>
  );
}
