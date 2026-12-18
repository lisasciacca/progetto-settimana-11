import { Modal } from 'react-bootstrap'
import buttonStyles from '../../../styles/Buttons.module.css'
import styles from './ConfirmDialog.module.css'

interface ConfirmDialogProps {
  isOpen: boolean
  title: string
  message: string
  confirmLabel: string
  onConfirm: () => void
  onCancel: () => void
}

// Glass window that asks for a confirmation before something is removed for good
function ConfirmDialog({ isOpen, title, message, confirmLabel, onConfirm, onCancel }: ConfirmDialogProps) {
  return (
    <Modal
      show={isOpen}
      onHide={onCancel}
      centered
      aria-labelledby="confirm-dialog-title"
      contentClassName={styles.confirmDialog}
      backdropClassName={styles.confirmDialogBackdrop}
    >
      <h2 id="confirm-dialog-title" className={styles.confirmDialogTitle}>
        {title}
      </h2>
      <p className={styles.confirmDialogMessage}>{message}</p>
      <div className={styles.confirmDialogActions}>
        <button
          type="button"
          className={`${buttonStyles.actionButton} ${buttonStyles.actionButtonSecondary}`}
          autoFocus
          onClick={onCancel}
        >
          Annulla
        </button>
        <button
          type="button"
          className={`${buttonStyles.actionButton} ${buttonStyles.actionButtonPrimary}`}
          onClick={onConfirm}
        >
          {confirmLabel}
        </button>
      </div>
    </Modal>
  )
}

export default ConfirmDialog
