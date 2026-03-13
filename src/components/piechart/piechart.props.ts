import type { LegendType } from "recharts"

export interface PVPieChart
{
    needLegend? : boolean | {

        legendType? : LegendType,
        
    }

    needAnimation? : boolean

}