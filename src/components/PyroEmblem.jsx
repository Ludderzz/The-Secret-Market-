import styles from './PyroEmblem.module.css'

export default function PyroEmblem() {
  return (
    <section className={styles.section} aria-label="Decorative emblem">
      <div className={styles.wrapper}>
        <svg
          viewBox="0 0 260 260"
          className={styles.svg}
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Outer rings */}
          <circle cx="130" cy="130" r="118" fill="none" stroke="#8B4513" strokeWidth="1.5" opacity="0.3"/>
          <circle cx="130" cy="130" r="106" fill="none" stroke="#8B4513" strokeWidth="0.7" opacity="0.2"/>
          <circle cx="130" cy="130" r="95"  fill="none" stroke="#C8873A" strokeWidth="0.5" opacity="0.15"/>

          {/* Tick marks around ring */}
          {[...Array(16)].map((_, i) => {
            const angle = (i / 16) * Math.PI * 2 - Math.PI / 2
            const x1 = 130 + 95 * Math.cos(angle)
            const y1 = 130 + 95 * Math.sin(angle)
            const x2 = 130 + 106 * Math.cos(angle)
            const y2 = 130 + 106 * Math.sin(angle)
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#8B4513" strokeWidth="1" opacity="0.5"/>
          })}

          {/* Leaf decorations */}
          <path d="M130 100 Q104 112 108 130 Q90 118 130 100Z" fill="#5C7A2D" opacity="0.55"/>
          <path d="M130 100 Q156 112 152 130 Q170 118 130 100Z" fill="#5C7A2D" opacity="0.55"/>
          <path d="M130 160 Q108 155 104 138 Q122 140 130 160Z" fill="#6B9A34" opacity="0.5"/>
          <path d="M130 160 Q152 155 156 138 Q138 140 130 160Z" fill="#6B9A34" opacity="0.5"/>
          <path d="M90 130 Q96 110 112 108 Q104 124 90 130Z" fill="#5C7A2D" opacity="0.45"/>
          <path d="M170 130 Q164 110 148 108 Q156 124 170 130Z" fill="#5C7A2D" opacity="0.45"/>

          {/* Flame */}
          <path d="M130 78 Q112 100 116 120 Q120 138 130 148 Q140 138 144 120 Q148 100 130 78Z" fill="#C8873A" opacity="0.65"/>
          <path d="M130 96 Q120 112 122 126 Q126 140 130 144 Q134 140 138 126 Q140 112 130 96Z" fill="#E8720A" opacity="0.75"/>
          <path d="M130 112 Q125 122 127 130 Q129 138 130 140 Q131 138 133 130 Q135 122 130 112Z" fill="#FFD700" opacity="0.6"/>
          <ellipse cx="130" cy="138" rx="6" ry="4" fill="#FFD700" opacity="0.35"/>

          {/* Centre dot */}
          <circle cx="130" cy="130" r="3" fill="#8B4513" opacity="0.4"/>
        </svg>
      </div>
    </section>
  )
}
