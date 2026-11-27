function Icon({ children, className = '', ...props }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
      {...props}
    >
      {children}
    </svg>
  )
}

export function DocumentIcon(props) {
  return (
    <Icon {...props}>
      <path d="M7 3.75h7l5 5v11.5a1 1 0 0 1-1 1H7a2 2 0 0 1-2-2v-13a2.5 2.5 0 0 1 2-2.5Z" />
      <path d="M14 4v5h5M8.5 13h7M8.5 16.5h7" />
    </Icon>
  )
}

export function DownloadIcon(props) {
  return (
    <Icon {...props}>
      <path d="M12 3.75v11.5m0 0 4-4m-4 4-4-4M5 16.75v2.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2.5" />
    </Icon>
  )
}

export function PersonIcon(props) {
  return (
    <Icon {...props}>
      <path d="M19.5 20.25a7.5 7.5 0 0 0-15 0M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
    </Icon>
  )
}

export function BoxIcon(props) {
  return (
    <Icon {...props}>
      <path d="m12 3.75 8 4.5v7.5l-8 4.5-8-4.5v-7.5l8-4.5Z" />
      <path d="m4.5 8.5 7.5 4.25 7.5-4.25M12 12.75v7" />
    </Icon>
  )
}

export function PlusIcon(props) {
  return (
    <Icon {...props}>
      <path d="M12 5v14M5 12h14" />
    </Icon>
  )
}

export function TrashIcon(props) {
  return (
    <Icon {...props}>
      <path d="M4.5 7h15m-13.5 0 .75 13h10.5L18 7M9 7V4h6v3m-4 4v5m2-5v5" />
    </Icon>
  )
}

export function MailIcon(props) {
  return (
    <Icon {...props}>
      <rect x="3.75" y="5.75" width="16.5" height="12.5" rx="2" />
      <path d="m4.5 7 7.5 6 7.5-6" />
    </Icon>
  )
}

export function PhoneIcon(props) {
  return (
    <Icon {...props}>
      <path d="M7.25 3.75h-2a1.5 1.5 0 0 0-1.5 1.5c0 8.28 6.72 15 15 15a1.5 1.5 0 0 0 1.5-1.5v-2l-4.5-2-2 2a12.6 12.6 0 0 1-5.5-5.5l2-2-2-4.5Z" />
    </Icon>
  )
}

export function PinIcon(props) {
  return (
    <Icon {...props}>
      <path d="M19 10.25c0 5-7 10-7 10s-7-5-7-10a7 7 0 1 1 14 0Z" />
      <circle cx="12" cy="10" r="2.25" />
    </Icon>
  )
}

export function SparklesIcon(props) {
  return (
    <Icon {...props}>
      <path d="m12 3 1.6 6.4L20 11l-6.4 1.6L12 19l-1.6-6.4L4 11l6.4-1.6L12 3Z" />
      <path d="m19 15 .7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7L19 15Z" />
    </Icon>
  )
}
