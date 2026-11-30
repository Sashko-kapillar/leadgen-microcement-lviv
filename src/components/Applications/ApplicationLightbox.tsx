import { useEffect, useRef } from 'react'
import type { ApplicationItem } from './data/applications.data'

type ApplicationLightboxProps = {
  item: ApplicationItem | null
  onClose: () => void
}

const ApplicationLightbox = ({ item, onClose }: ApplicationLightboxProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current

    if (!dialog || !item) return

    const previousBodyOverflow = document.body.style.overflow

    if (!dialog.open) {
      dialog.showModal()
    }

    document.body.style.overflow = 'hidden'

    return () => {
      if (dialog.open) {
        dialog.close()
      }

      document.body.style.overflow = previousBodyOverflow
    }
  }, [item])

  return (
    <dialog
      ref={dialogRef}
      className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none items-center justify-center overflow-y-auto bg-transparent px-4 py-6 backdrop:bg-black/70 backdrop:backdrop-blur-sm open:flex"
      aria-labelledby="application-lightbox-title"
      aria-describedby="application-lightbox-description"
      onCancel={event => {
        event.preventDefault()
        onClose()
      }}
      onClick={event => {
        if (event.target === event.currentTarget) {
          onClose()
        }
      }}
    >
      {item && (
        <div className="bg-bg-light relative max-h-full w-fit max-w-5xl overflow-y-auto rounded-2xl shadow-xl">
          {/* Close button */}
          <button
            type="button"
            className="text-text-main focus-visible:outline-accent absolute top-3 right-3 z-10 flex size-10 cursor-pointer items-center justify-center rounded-full bg-white/90 text-xl leading-none shadow-sm transition-opacity duration-300 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2"
            onClick={onClose}
            aria-label="Закрити перегляд фото"
          >
            <span aria-hidden="true">×</span>
          </button>

          {/* Image */}
          <img
            src={item.image}
            alt={item.imageAlt}
            className="max-h-[78vh] w-full object-contain"
          />

          {/* Description */}
          <div className="border-border-soft border-t px-5 py-4">
            <h3 id="application-lightbox-title" className="text-text-inverse text-lg font-semibold">
              {item.title}
            </h3>

            <p
              id="application-lightbox-description"
              className="text-text-inverse mt-1 text-sm leading-6"
            >
              {item.text}
            </p>
          </div>
        </div>
      )}
    </dialog>
  )
}

export default ApplicationLightbox
