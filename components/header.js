import Image from 'next/image'
import Link from 'next/link'
import { Fragment } from 'react'
import { defaultLocale, locales } from '../data/locales.js'
import settings from '../data/settings.js'
import { breakpoints, colors } from '../data/theme.js'

const Header = ({ locale }) => {
  const oppositeLocale = locales.find((candidate) => candidate !== locale)

  return (
    <div>
      <div className="flex items-center mx-3 my-2 md:m-0">
        <div className="logo my-0 md:my-2 mr-4 shrink-0">
          <Image
            src="/images/logo.png"
            width="90"
            height="90"
            alt={settings.text[locale].logoAlt}
          />
        </div>
        <h1
          className="title"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: This localized markup comes from data/settings.js.
          dangerouslySetInnerHTML={{
            __html: settings.text[locale].headerTitle,
          }}
        />
      </div>

      <div className="stripe"></div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-0 md:gap-10">
        <div className="md:col-span-7">
          <div
            className="py-5 px-8"
            // biome-ignore lint/security/noDangerouslySetInnerHtml: This localized markup comes from data/settings.js.
            dangerouslySetInnerHTML={{
              __html: settings.text[locale].introText,
            }}
          />
          <div className="bg-dark rounded-md text-white py-5 px-5 md:px-8 mx-3 md:mx-0 mb-5">
            <h2 className="mb-2">{settings.text[locale].howItWorksTitle}</h2>
            <div
              className="pl-8"
              // biome-ignore lint/security/noDangerouslySetInnerHtml: This localized markup comes from data/settings.js.
              dangerouslySetInnerHTML={{
                __html: settings.text[locale].howItWorksContent,
              }}
            />
          </div>
        </div>
        <div className="md:col-span-5">
          <div className="pb-10 md:py-5 px-8">
            <h3 className="mb-2">
              {settings.text[locale].benefitCategoriesSectionTitle}{' '}
            </h3>
            <dl className="benefits-list">
              {settings.benefitCategories.map((benefitCategory) => (
                <Fragment key={benefitCategory.key}>
                  <dt>{benefitCategory.text[locale].title}</dt>
                  <dd>{benefitCategory.text[locale].description}</dd>
                </Fragment>
              ))}
            </dl>
          </div>

          {oppositeLocale && (
            <Link
              href={
                oppositeLocale === defaultLocale ? '/' : `/${oppositeLocale}`
              }
              prefetch={false}
              onNavigate={() => {
                // biome-ignore lint/suspicious/noDocumentCookie: Set the locale before the navigation request is sent.
                document.cookie = `NEXT_LOCALE=${oppositeLocale}; Path=/; SameSite=Lax`
              }}
              className="btn btn-light btn-block mx-3 md:mx-0 mb-8 md:mb-0"
            >
              {settings.text[locale].translationContent}
            </Link>
          )}
        </div>
      </div>

      <style jsx>{`
        .logo {
          width: 50px;
          height: 50px;
        }

        .title {
          font-size: 22px;
        }

        .stripe {
          height: 7px;
          background: ${colors.headerStripe};
        }

        .benefits-list dt {
          font-weight: bold;
          font-size: 15px;
          margin-top: 8px;
        }

        .benefits-list dd {
          font-size: 13px;
          margin-left: 15px;
        }

        @media (min-width: ${breakpoints.large}) {
          .logo {
            width: 90px;
            height: 90px;
          }

          .title {
            font-size: 36px;
          }
        }
      `}</style>
    </div>
  )
}

export default Header
