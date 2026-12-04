interface SectionHeadingProps {
  kicker: string
  title: string
  intro?: string
  id?: string
  align?: 'split' | 'center'
}

export default function SectionHeading({
  kicker,
  title,
  intro,
  id,
  align = 'split',
}: SectionHeadingProps) {
  return (
    <div className={`section-head section-head--${align}`}>
      <div className="section-head__main">
        <p className="eyebrow">{kicker}</p>
        <h2 className="section-title" id={id}>
          {title}
        </h2>
      </div>
      {intro ? <p className="section-intro">{intro}</p> : null}
    </div>
  )
}
