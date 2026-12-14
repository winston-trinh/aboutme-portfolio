import { useRef } from 'react'
import { useDialog } from '../hooks/useDialog'
import styles from './Sheet.module.css'

export interface SheetAction {
  label: string
  onSelect: () => void
  danger?: boolean
}

/** Instagram-style action list: a centered card on desktop, the same card on phones. */
export function Sheet({ label, actions, onClose }: { label: string; actions: SheetAction[]; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useDialog(ref, onClose)
  return (
    <dialog
      ref={ref}
      className={styles.sheet}
      aria-label={label}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <ul>
        {actions.map((a) => (
          <li key={a.label}>
            <button type="button" className={a.danger ? styles.danger : undefined} onClick={a.onSelect}>
              {a.label}
            </button>
          </li>
        ))}
        <li>
          <button type="button" onClick={onClose}>
            Cancel
          </button>
        </li>
      </ul>
    </dialog>
  )
}
