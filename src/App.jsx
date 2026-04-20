import WoodBanner from './components/WoodBanner'
import CraftIcons from './components/CraftIcons'
import EventInfo from './components/EventInfo'
import PyroEmblem from './components/PyroEmblem'
import AddressBlock from './components/AddressBlock'
import WoodFooter from './components/WoodFooter'
import styles from './App.module.css'

export default function App() {
  return (
    <div className={styles.page}>
      <div className={styles.poster}>
        <WoodBanner />
        <CraftIcons />
        <EventInfo />
        <PyroEmblem />
        <AddressBlock />
        <WoodFooter />
      </div>
    </div>
  )
}
