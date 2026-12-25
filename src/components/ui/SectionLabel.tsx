interface Props {
  children: string
}

export function SectionLabel({ children }: Props) {
  return (
    <p className="section-label-inline">
      {children}
      <span className="section-label-line" aria-hidden="true" />
    </p>
  )
}
