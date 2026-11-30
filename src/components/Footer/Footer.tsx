import iconsSprite from '../../assets/images/svg/icons.svg'
import { decodePhone, formatPhone } from '@/lib/decodePhone'
import { useWorkingHours } from '@/hooks/useWorkingHours'

import {
  footerBrand,
  footerContacts,
  footerCta,
  footerNavigation,
  footerServices,
} from './data/footer.data'

interface FooterProps {
  onPolicyClick?: () => void
}

const Footer = ({ onPolicyClick }: FooterProps) => {
  const currentYear = new Date().getFullYear()
  const copyrightYears = `2024–${currentYear}`
  const phone = decodePhone(footerContacts.phone.encoded)
  const isOpen = useWorkingHours()

  return (
    <footer id="contacts" className="bg-cta text-text-inverse">
      <div className="section-container py-10 sm:py-12 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_1fr_1fr] lg:gap-12">
          {/* Brand and CTA */}
          <div>
            <a
              href="/"
              className="text-logo text-accent-soft hover:text-accent-muted focus-visible:outline-accent-soft inline-block max-w-64 text-balance transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4"
              aria-label={`${footerBrand.title} — перейти на головну сторінку`}
            >
              {footerBrand.title}
            </a>

            <p className="text-body text-text-inverse/70 mt-5 max-w-80">{footerBrand.text}</p>

            <a
              href={footerCta.href}
              className="text-button bg-accent-soft text-cta hover:bg-accent-muted focus-visible:outline-accent-soft mt-7 inline-flex min-h-12 items-center justify-center rounded-md px-6 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              {footerCta.label}
            </a>
          </div>

          {/* Footer navigation */}
          <nav aria-labelledby="footer-navigation-title">
            <h2 id="footer-navigation-title" className="text-card-title text-accent-soft mb-4">
              Навігація
              <span className="sr-only"> у футері</span>
            </h2>

            <ul role="list" className="space-y-3">
              {footerNavigation.map(item => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-body text-text-inverse/70 hover:text-accent-soft focus-visible:outline-accent-soft inline-flex transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <div>
            <h2 className="text-card-title text-accent-soft mb-4">Послуги</h2>

            <ul role="list" className="space-y-3">
              {footerServices.map(service => (
                <li key={service} className="text-body text-text-inverse/70">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h2 className="text-card-title text-accent-soft mb-4">Контакти</h2>

            <address className="not-italic">
              <ul role="list" className="space-y-4">
                {/* Phone */}
                <li className="flex items-center gap-3">
                  <svg aria-hidden="true" focusable="false" className="size-5 shrink-0">
                    <use href={`${iconsSprite}#phone`} />
                  </svg>

                  {isOpen === true ? (
                    <a
                      href={`tel:${phone}`}
                      className="text-body-medium text-text-inverse hover:text-accent-soft focus-visible:outline-accent-soft transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4"
                    >
                      {formatPhone(phone)}
                    </a>
                  ) : (
                    <span className="text-body-medium text-text-inverse/70">
                      {isOpen === false ? 'Зараз не працюємо' : 'Перевіряємо графік…'}
                    </span>
                  )}
                </li>

                {/* Location */}
                <li className="flex gap-3">
                  <svg aria-hidden="true" focusable="false" className="size-5 shrink-0">
                    <use href={`${iconsSprite}#location`} />
                  </svg>

                  <span className="text-body text-text-inverse/70">{footerContacts.location}</span>
                </li>

                {/* Working hours */}
                <li className="flex gap-3">
                  <svg aria-hidden="true" focusable="false" className="size-5 shrink-0">
                    <use href={`${iconsSprite}#working-hours`} />
                  </svg>

                  <span className="text-body text-text-inverse/70">
                    {footerContacts.schedule.map(item => (
                      <span key={item} className="block">
                        {item}
                      </span>
                    ))}
                  </span>
                </li>
              </ul>
            </address>
          </div>
        </div>

        {/* Copyright and privacy policy */}
        <div className="border-border-soft/15 mt-10 border-t pt-6 sm:mt-12 lg:mt-14">
          <div className="text-caption text-text-inverse/50 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3">
            <span>
              © {copyrightYears} {footerBrand.title}. Усі права захищені.
            </span>

            {onPolicyClick && (
              <button
                type="button"
                onClick={onPolicyClick}
                className="text-accent-soft hover:text-accent-muted focus-visible:outline-accent-soft w-fit text-left underline-offset-4 transition-colors duration-300 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                Політика конфіденційності
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
