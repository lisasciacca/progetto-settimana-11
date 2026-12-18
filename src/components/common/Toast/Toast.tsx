import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../../../store/hooks'
import { hideToast } from '../../../store/toastSlice'
import styles from './Toast.module.css'

const toastDurationMilliseconds = 2000

// Small confirmation message shown for a moment (for example "Aggiunto alla coda")
function Toast() {
  const dispatch = useAppDispatch()
  const message = useAppSelector((state) => state.toast.message)
  const toastId = useAppSelector((state) => state.toast.toastId)

  useEffect(() => {
    if (message === null) {
      return
    }

    const hideTimeout = window.setTimeout(() => dispatch(hideToast()), toastDurationMilliseconds)
    return () => window.clearTimeout(hideTimeout)
  }, [message, toastId, dispatch])

  // The container is always on the page, so screen readers announce the message when it appears
  return (
    <div className={styles.toastArea} role="status">
      {message !== null && <p className={styles.toast}>{message}</p>}
    </div>
  )
}

export default Toast
