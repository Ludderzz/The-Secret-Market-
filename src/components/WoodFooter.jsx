import styles from './WoodFooter.module.css'

export default function WoodFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.topEdge} />
      <div className={styles.woodTexture} aria-hidden="true">
        {[...Array(5)].map((_, i) => (
          <div key={i} className={styles.grain} style={{ top: `${15 + i * 18}%` }} />
        ))}
      </div>
      <p className={styles.text}>Handmade with love ✦ Glastonbury</p>
    </footer>
  )
}
