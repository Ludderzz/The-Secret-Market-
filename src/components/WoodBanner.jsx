import styles from './WoodBanner.module.css'

export default function WoodBanner() {
  return (
    <header className={styles.banner}>
      <div className={styles.woodTexture} aria-hidden="true">
        {[...Array(8)].map((_, i) => (
          <div key={i} className={styles.grain} style={{ top: `${10 + i * 12}%`, animationDelay: `${i * 0.3}s` }} />
        ))}
        <div className={styles.scorchLeft} />
        <div className={styles.scorchRight} />
      </div>
      <div className={styles.content}>
        <p className={styles.eyebrow}>The Little</p>
        <h1 className={styles.title}>Secret</h1>
        <p className={styles.subtitle}>Market</p>
      </div>
      <div className={styles.bottomEdge} />
    </header>
  )
}
