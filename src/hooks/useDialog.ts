import { useEffect, useRef, type RefObject } from 'react'

/**
 * Show a <dialog> as a modal for as long as the component is mounted: focus trap, top layer,
 * Esc to close (handed to `onClose` so the URL stays in charge) and no page scroll behind it.
 */
export function useDialog(ref: RefObject<HTMLDialogElement>, onClose: () => void) {
  const close = useRef(onClose)
  close.current = onClose

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (!dialog.open) dialog.showModal()
    // Start focus on the dialog itself so the close button doesn't open with a focus ring.
    dialog.tabIndex = -1
    dialog.focus()
    const root = document.documentElement
    const overflow = root.style.overflow
    root.style.overflow = 'hidden'
    const onCancel = (e: Event) => {
      e.preventDefault()
      close.current()
    }
    dialog.addEventListener('cancel', onCancel)
    return () => {
      dialog.removeEventListener('cancel', onCancel)
      root.style.overflow = overflow
      if (dialog.open) dialog.close()
    }
  }, [ref])
}
