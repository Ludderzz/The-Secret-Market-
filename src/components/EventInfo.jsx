import styles from './EventInfo.module.css'

function Divider() {
  return (
    <div className={styles.divider} aria-hidden="true">
      <span className={styles.line} />
      <span className={styles.star}>✦</span>
      <span className={styles.line} />
    </div>
  )
}

export default function EventInfo() {
  return (
    <section className={styles.section} aria-label="Event details">
      <Divider />
      <div className={styles.timeBlock}>
        <p className={styles.day}>Tuesdays</p>
        <p className={styles.time}>10am – 4pm</p>
      </div>
      <Divider />
      <p className={styles.tagline}>handmade crafts &amp; more</p>
    </section>
  )
}
