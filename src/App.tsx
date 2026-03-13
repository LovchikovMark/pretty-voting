import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import styles from './App.module.scss'
import { PVBar } from './components/bar/bar'
import { PVPieChart } from './components/piechart/piechart'
import { PVColumn } from './components/column/column'

function App() {

  return (
    
    <section className={styles.main}>

        <PVBar/>
        <PVPieChart/>
        <PVColumn/>

    </section>

  )

}

export default App
