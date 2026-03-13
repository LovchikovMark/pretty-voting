import { useEffect } from 'react'
import styles from './bar.module.scss'

export function PVBar()
{
    const data = {
        
        total: 120,
        results: {
            'За': 50,
            'Против': 30,
            'Воздержались': 40
        }
    }

    useEffect(() => {

    }, [])

    return(

        <section className={styles.main}> 
            {
                Object.entries(data.results).map(([key, value]) => (
                    <div className={styles.vote}> 
                        <p>{Math.floor((value / data.total) * 100)}% {key}</p>
                        <div style={{height: "2px", width: `${Math.floor((value / data.total) * 100)}%`, backgroundColor: "black", alignSelf: "center"}}></div>
                    </div>
                ))
            }
        </section>

    )

}