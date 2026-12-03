
export interface Banner {
  id: number

  title: string
  subtitle: string
  description: string

  buttonText: string
  link: string

  desktopImage?: string
  mobileImage?: string

  background: string

  active: boolean
  position: number
}
