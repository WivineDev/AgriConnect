declare module '*.jsx' {
  import type { ComponentType, ReactNode } from 'react'
  const component: ComponentType<{ children?: ReactNode; [prop: string]: unknown }>
  export default component
}
