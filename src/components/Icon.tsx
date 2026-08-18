import type { ReactNode } from 'react'

interface IconProps {
  name: 'arrow' | 'check' | 'document' | 'lock' | 'sparkle' | 'upload' | 'user' | 'info' | 'clock'
  size?: number
}

export function Icon({ name, size = 20 }: IconProps) {
  const paths: Record<IconProps['name'], ReactNode> = {
    arrow: <path d="M5 12h14m-5-5 5 5-5 5" />,
    check: <path d="m5 12 4 4L19 6" />,
    document: <><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v5h5M10 13h5m-5 4h5" /></>,
    lock: <><rect x="5" y="10" width="14" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></>,
    sparkle: <path d="m12 3 1.4 4.6L18 9l-4.6 1.4L12 15l-1.4-4.6L6 9l4.6-1.4zM5 15l.7 2.3L8 18l-2.3.7L5 21l-.7-2.3L2 18l2.3-.7z" />,
    upload: <><path d="M12 16V4m-4 4 4-4 4 4" /><path d="M5 14v6h14v-6" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
    info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v6m0-10h.01" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}
