
import toast from 'react-hot-toast'

export function notifySuccess(message: string) {
  return toast.success(message)
}

export function notifyError(message: string) {
  return toast.error(message)
}

export function notifyInfo(message: string) {
  return toast(message, {
    icon: 'ℹ️',
  })
}

export function notifyLoading(message: string) {
  return toast.loading(message)
}

export function dismissNotification(id?: string) {
  toast.dismiss(id)
}
