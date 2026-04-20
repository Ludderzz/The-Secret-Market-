import styles from './AddressBlock.module.css'

export default function AddressBlock() {
  const mapsUrl = 'https://maps.google.com/?q=Church+Lane+Hub,+Church+Lane,+Glastonbury,+BA6+9JQ'

  return (
    <section className={styles.section} aria-label="Location">
      <div className={styles.frame}>
        <p className={styles.findUs}>find us at</p>
        <p className={styles.venue}>Church Lane Hub</p>
        <address className={styles.address}>
          Church Lane, Glastonbury
          <br />
          BA6 9JQ
        </address>
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.mapLink}
        >
          Open in Maps ↗
        </a>
      </div>
    </section>
  )
}
