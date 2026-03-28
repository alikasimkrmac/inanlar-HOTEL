export interface Room {
  slug: string
  name: string
  size: number
  description: string
  images: string[]
  features?: string[]
}

export interface NavItem {
  label: string
  href: string
  children?: NavItem[]
  size?: string
}

export interface Service {
  icon: string
  title: string
  description: string
}

export interface GeneralInfo {
  number: string
  value: string
  label: string
}
