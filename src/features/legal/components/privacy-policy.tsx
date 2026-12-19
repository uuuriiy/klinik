import { Container } from "@/shared/components/container"
import { PageHero } from "@/shared/components/page-hero"
import { Prose } from "@/shared/components/prose"
import { Section } from "@/shared/components/section"
import { fullAddress, siteConfig } from "@/shared/config/site"

// DRAFT template — must be reviewed by the clinic's lawyer before launch.
export function PrivacyPolicy() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Політика конфіденційності", href: "/privacy" }]}
        title="Політика конфіденційності"
        lead="Як ми збираємо, використовуємо й захищаємо ваші персональні дані."
      />
      <Section>
        <Container className="max-w-4xl px-0 md:px-0">
          <Prose>
            <p>
              Ця політика описує, як {siteConfig.legalName} (далі — «Центр») обробляє персональні
              дані відвідувачів сайту відповідно до Закону України «Про захист персональних даних».
            </p>
            <h2>Які дані ми збираємо</h2>
            <ul>
              <li>Ім&apos;я та номер телефону, які ви вказуєте у формі запису.</li>
              <li>Бажану послугу, лікаря, дату та коментар — якщо ви їх заповнили.</li>
              <li>
                Технічні дані (тип пристрою, сторінки сайту) — у знеособленому вигляді для
                аналітики.
              </li>
            </ul>
            <h2>Навіщо</h2>
            <p>
              Виключно для того, щоб зв&apos;язатися з вами, підтвердити запис на прийом і
              покращувати роботу сайту. Ми не продаємо й не передаємо ваші дані третім особам для
              реклами.
            </p>
            <h2>Скільки зберігаємо</h2>
            <p>
              Дані заявки зберігаються не довше, ніж це потрібно для запису на прийом, але не більше
              12 місяців, якщо ви не стали пацієнтом Центру.
            </p>
            <h2>Ваші права</h2>
            <p>
              Ви можете дізнатися, які дані про вас ми зберігаємо, виправити їх або попросити
              видалити.{" "}
              {!!siteConfig.email && (
                <>
                  Напишіть нам на <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>{" "}
                  або{" "}
                </>
              )}
              {siteConfig.email ? "зателефонуйте" : "Зателефонуйте"} за номером{" "}
              <a href={siteConfig.phone.href}>{siteConfig.phone.display}</a>.
            </p>
            <h2>Контакти</h2>
            <p>
              {siteConfig.legalName}, {fullAddress}.
            </p>
          </Prose>
        </Container>
      </Section>
    </>
  )
}
