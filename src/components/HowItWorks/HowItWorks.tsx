import { useEffect, useRef, useState } from 'react'
import HowStepCard from './HowStepCard'
import { howItWorksData } from './data/how-it-works.data'

const HowItWorks = () => {
  const { title, subtitle, steps } = howItWorksData

  const listRef = useRef<HTMLOListElement>(null)

  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(false)

  const updateScrollState = () => {
    const list = listRef.current

    if (!list) return

    const maxScroll = list.scrollWidth - list.clientWidth

    setCanScrollLeft(list.scrollLeft > 2)
    setCanScrollRight(list.scrollLeft < maxScroll - 2)
  }

  useEffect(() => {
    const list = listRef.current

    if (!list) return

    updateScrollState()

    const observer = new ResizeObserver(updateScrollState)

    observer.observe(list)

    return () => observer.disconnect()
  }, [])

  const scrollSteps = (direction: -1 | 1) => {
    const list = listRef.current

    if (!list) return

    const firstCard = list.children[0]
    const secondCard = list.children[1]

    if (!firstCard || !secondCard) return

    const scrollDistance =
      secondCard.getBoundingClientRect().left - firstCard.getBoundingClientRect().left

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    list.scrollBy({
      left: scrollDistance * direction,
      behavior: prefersReducedMotion ? 'instant' : 'smooth',
    })
  }

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-title"
      className="bg-bg-page-soft py-16 sm:py-20 lg:py-24"
    >
      <div className="section-container">
        <header className="section-header">
          <h2 id="how-it-works-title" className="section-title">
            {title}
          </h2>

          <p className="section-subtitle">{subtitle}</p>
        </header>

        <ol
          id="how-it-works-steps"
          ref={listRef}
          role="list"
          tabIndex={0}
          aria-labelledby="how-it-works-title"
          onScroll={updateScrollState}
          className="focus-visible:outline-accent -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 focus-visible:outline-2 focus-visible:outline-offset-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-8 lg:overflow-visible lg:px-0 lg:pb-0"
        >
          {steps.map((step, index) => (
            <HowStepCard key={step.id} step={step} isLast={index === steps.length - 1} />
          ))}
        </ol>

        {/* Mobile scroll controls */}
        <div className="mt-2 flex items-center justify-center gap-3 lg:hidden">
          <button
            type="button"
            onClick={() => scrollSteps(-1)}
            disabled={!canScrollLeft}
            aria-label="Попередній етап"
            aria-controls="how-it-works-steps"
            className="text-accent focus-visible:outline-accent flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full transition-opacity duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-default disabled:opacity-25"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-6"
              aria-hidden="true"
              focusable="false"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>

          <p className="text-text-muted text-center text-sm">Гортайте, щоб побачити всі етапи</p>

          <button
            type="button"
            onClick={() => scrollSteps(1)}
            disabled={!canScrollRight}
            aria-label="Наступний етап"
            aria-controls="how-it-works-steps"
            className="text-accent focus-visible:outline-accent flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full transition-opacity duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-default disabled:opacity-25"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-6"
              aria-hidden="true"
              focusable="false"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
