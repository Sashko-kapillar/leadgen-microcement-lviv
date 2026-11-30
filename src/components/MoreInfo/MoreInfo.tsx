import MoreInfoForm from './MoreInfoForm'
import bgInfo from '../../assets/images/moreInfo/bg-form.webp'

export default function MoreInfo() {
  return (
    <section
      id="more-info"
      aria-labelledby="more-info-title"
      className="bg-page-soft relative min-h-dvh overflow-hidden py-16 md:py-20 lg:py-24"
    >
      {/* Background image */}
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat opacity-100"
        style={{ backgroundImage: `url(${bgInfo})` }}
        aria-hidden="true"
      />

      {/* Background overlay */}
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(250,248,244,0.5),rgba(250,248,244,0.6))]"
        aria-hidden="true"
      />

      <div className="section-container relative z-10">
        <div className="relative z-20">
          <header className="section-header">
            <h2 id="more-info-title" className="section-title">
              Залиште заявку сьогодні
            </h2>

            <p className="section-subtitle">
              Оберіть потрібний варіант — менеджер зв’яжеться з вами протягом години у робочий час.
            </p>
          </header>

          <MoreInfoForm />
        </div>
      </div>
    </section>
  )
}
