import { useEffect, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

type ModalProps = {
  children: ReactNode
  onClose: () => void
  labelledBy?: string
  describedBy?: string
}

const Modal = ({ children, onClose, labelledBy, describedBy }: ModalProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current

    if (!dialog) return

    const previousBodyOverflow = document.body.style.overflow
    const previousActiveElement = document.activeElement

    if (!dialog.open) {
      dialog.showModal()
    }

    document.body.style.overflow = 'hidden'

    closeButtonRef.current?.focus({ preventScroll: true })

    return () => {
      if (dialog.open) {
        dialog.close()
      }

      document.body.style.overflow = previousBodyOverflow

      if (previousActiveElement instanceof HTMLElement && previousActiveElement.isConnected) {
        previousActiveElement.focus({ preventScroll: true })
      }
    }
  }, [])

  return createPortal(
    <dialog
      ref={dialogRef}
      aria-labelledby={labelledBy}
      aria-describedby={describedBy}
      aria-label={labelledBy ? undefined : 'Діалогове вікно'}
      className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none items-center justify-center overflow-hidden bg-transparent px-4 py-4 backdrop:bg-black/60 backdrop:backdrop-blur-[2px] open:flex sm:py-6"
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
      <div className="border-border-soft bg-bg-card relative max-h-[90dvh] w-full max-w-[430px] overflow-y-auto overscroll-contain rounded-3xl border p-5 shadow-2xl sm:max-w-[760px] sm:p-8 lg:max-w-[860px] lg:p-10">
        {/* Close button */}
        <button
          ref={closeButtonRef}
          type="button"
          aria-label="Закрити вікно"
          onClick={onClose}
          className="text-text-main hover:bg-bg-card-muted focus-visible:ring-accent absolute top-4 right-4 z-10 flex size-8 items-center justify-center rounded-full transition-colors duration-300 focus:outline-none focus-visible:ring-2 sm:top-5 sm:right-5"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="size-5"
            aria-hidden="true"
            focusable="false"
          >
            <path
              d="M18 6 6 18M6 6l12 12"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </button>

        {children}
      </div>
    </dialog>,
    document.body
  )
}

export default Modal
