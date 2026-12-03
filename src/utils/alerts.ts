
import Swal from 'sweetalert2'

const BazuhAlert = Swal.mixin({
  confirmButtonColor: '#0746ad',
  cancelButtonColor: '#64748b',
  background: '#ffffff',
  color: '#172033',
  reverseButtons: true,
  heightAuto: false,
})

export function showSuccess(
  title: string,
  message: string
) {
  return BazuhAlert.fire({
    icon: 'success',
    title,
    text: message,
    confirmButtonText: 'Continuar',
  })
}

export function showError(
  title: string,
  message: string
) {
  return BazuhAlert.fire({
    icon: 'error',
    title,
    text: message,
    confirmButtonText: 'Entendi',
  })
}

export function showWarning(
  title: string,
  message: string
) {
  return BazuhAlert.fire({
    icon: 'warning',
    title,
    text: message,
    confirmButtonText: 'Entendi',
  })
}

export function showInfo(
  title: string,
  message: string
) {
  return BazuhAlert.fire({
    icon: 'info',
    title,
    text: message,
    confirmButtonText: 'Entendi',
  })
}

export async function showConfirm(
  title: string,
  message: string,
  confirmText = 'Confirmar',
  cancelText = 'Voltar'
): Promise<boolean> {

  const result = await BazuhAlert.fire({
    icon: 'question',
    title,
    text: message,
    showCancelButton: true,
    confirmButtonText: confirmText,
    cancelButtonText: cancelText,
  })

  return result.isConfirmed
}
