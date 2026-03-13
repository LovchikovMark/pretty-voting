import { PieChart, Pie, Legend } from 'recharts'  // Cell не нужен
import styles from './piechart.module.scss'

export function PVPieChart()
{
    const data = {
        label: "Нравится PrettyVoting?",
        total: 120,
        results: {
            'За': 100,
            'Против': 10,
            'Воздержались': 10
        }
    }

    // Подготовка данных
    const chartData = Object.entries(data.results).map(([name, value], index) => ({
        name: name,
        value: value,
        fill: index === 0 ? '#4CAF50' : index === 1 ? '#F44336' : '#FFC107'
    }))

    return(
        <PieChart width={400} height={400} className={styles.main}>
            <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                outerRadius={80}
                // labelLine={false}
                // label={({ name, percent }) => 
                //     `${name}: ${(percent * 100).toFixed(0)}%`
                // }
                dataKey="value"
                isAnimationActive={false}
                legendType='circle'
            />
            <Legend
                verticalAlign='bottom'
                align='center'
                iconType='circle'
                layout='vertical'
                wrapperStyle={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "5px"
                }}
            />
        </PieChart>
    )
}