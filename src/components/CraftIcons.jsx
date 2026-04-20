import styles from './CraftIcons.module.css'

const icons = [
  {
    label: 'Wood burning',
    svg: (
      <svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="18" width="40" height="10" rx="5" fill="#5C2D0A" opacity="0.75"/>
        <rect x="27" y="27" width="6" height="16" rx="2" fill="#3B1A06" opacity="0.8"/>
        <polygon points="28,43 32,43 30,56" fill="#8B4513" opacity="0.85"/>
        <path d="M26 58 Q24 52 26 46 Q28 40 26 34" stroke="#C8873A" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M30 58 Q32 52 30 46 Q28 40 30 34" stroke="#E8720A" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M34 58 Q36 52 34 46 Q32 40 34 34" stroke="#C8873A" strokeWidth="1.2" strokeLinecap="round" opacity="0.7"/>
      </svg>
    )
  },
  {
    label: 'Candle making',
    svg: (
      <svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="22" y="28" width="16" height="28" rx="3" fill="#D4A843" opacity="0.85"/>
        <path d="M22 32 Q30 26 38 32" fill="#C89830" opacity="0.5"/>
        <line x1="30" y1="26" x2="30" y2="18" stroke="#8B4513" strokeWidth="2" strokeLinecap="round"/>
        <ellipse cx="30" cy="16" rx="4" ry="7" fill="#E8720A" opacity="0.9"/>
        <ellipse cx="30" cy="14" rx="2" ry="4" fill="#FFD700" opacity="0.95"/>
        <ellipse cx="30" cy="13" rx="1" ry="2" fill="white" opacity="0.6"/>
      </svg>
    )
  },
  {
    label: 'Sewing & textiles',
    svg: (
      <svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="30" cy="32" r="20" fill="#8B3A7A" opacity="0.65"/>
        <path d="M12 24 Q30 18 48 24" stroke="#6B2A5A" strokeWidth="1.5" fill="none"/>
        <path d="M10 32 Q30 26 50 32" stroke="#6B2A5A" strokeWidth="1.5" fill="none"/>
        <path d="M12 40 Q30 34 48 40" stroke="#6B2A5A" strokeWidth="1.5" fill="none"/>
        <path d="M22 12 Q18 32 20 52" stroke="#6B2A5A" strokeWidth="1.2" fill="none" opacity="0.7"/>
        <path d="M38 12 Q42 32 40 52" stroke="#6B2A5A" strokeWidth="1.2" fill="none" opacity="0.7"/>
        <circle cx="30" cy="32" r="4" fill="#6B2A5A" opacity="0.5"/>
      </svg>
    )
  },
  {
    label: 'Painting',
    svg: (
      <svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="27" y="8" width="6" height="30" rx="2" fill="#8B4513" opacity="0.8"/>
        <ellipse cx="30" cy="10" rx="7" ry="10" fill="#C8873A" opacity="0.85"/>
        <rect x="25" y="37" width="10" height="6" rx="1" fill="#A0A0A0" opacity="0.7"/>
        <path d="M25 43 Q27 56 30 58 Q33 56 35 43Z" fill="#2C1708" opacity="0.8"/>
        <ellipse cx="30" cy="58" rx="3" ry="2" fill="#3B1F0A" opacity="0.4"/>
      </svg>
    )
  },
  {
    label: 'Natural botanicals',
    svg: (
      <svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M30 55 Q20 35 30 10 Q40 35 30 55Z" fill="#5C7A2D" opacity="0.8"/>
        <line x1="30" y1="55" x2="30" y2="12" stroke="#3B5C1A" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M30 35 Q18 28 14 18 Q24 20 30 35Z" fill="#6B9A34" opacity="0.7"/>
        <path d="M30 28 Q42 21 46 11 Q36 13 30 28Z" fill="#5C7A2D" opacity="0.65"/>
        <path d="M30 44 Q20 42 16 34 Q24 34 30 44Z" fill="#6B9A34" opacity="0.6"/>
      </svg>
    )
  },
]

export default function CraftIcons() {
  return (
    <section className={styles.section} aria-label="Craft types">
      <div className={styles.borderTop} />
      <div className={styles.grid}>
        {icons.map((icon, i) => (
          <div
            key={icon.label}
            className={styles.icon}
            style={{ animationDelay: `${0.3 + i * 0.1}s` }}
            title={icon.label}
          >
            <div className={styles.iconSvg}>{icon.svg}</div>
            <span className={styles.iconLabel}>{icon.label}</span>
          </div>
        ))}
      </div>
      <div className={styles.borderBottom} />
    </section>
  )
}
