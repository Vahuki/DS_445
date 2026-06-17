'use client'

import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  XAxis,
  YAxis,
} from 'recharts'
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  type ChartConfig,
} from '@/components/ui/chart'
import { modelMetrics } from '@/lib/data'

const accuracyConfig = {
  map50: { label: 'mAP@50', color: 'var(--chart-1)' },
  map5095: { label: 'mAP@50:95', color: 'var(--chart-2)' },
  precision: { label: 'Precision', color: 'var(--chart-3)' },
  recall: { label: 'Recall', color: 'var(--chart-4)' },
} satisfies ChartConfig

const speedConfig = {
  fps: { label: 'FPS', color: 'var(--chart-1)' },
} satisfies ChartConfig

const accuracyData = modelMetrics.map((m) => ({
  model: m.model,
  map50: +(m.map50 * 100).toFixed(1),
  map5095: +(m.map5095 * 100).toFixed(1),
  precision: +(m.precision * 100).toFixed(1),
  recall: +(m.recall * 100).toFixed(1),
}))

const speedData = modelMetrics.map((m) => ({
  model: m.model,
  fps: m.fps,
}))

export function AccuracyChart() {
  return (
    <ChartContainer config={accuracyConfig} className="h-[340px] w-full">
      <BarChart accessibilityLayer data={accuracyData} margin={{ top: 8 }}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="model"
          tickLine={false}
          axisLine={false}
          tickMargin={10}
        />
        <YAxis
          domain={[70, 100]}
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          width={36}
        />
        <ChartTooltip content={<ChartTooltipContent />} />
        <ChartLegend content={<ChartLegendContent />} />
        <Bar dataKey="map50" fill="var(--color-map50)" radius={4} />
        <Bar dataKey="map5095" fill="var(--color-map5095)" radius={4} />
        <Bar dataKey="precision" fill="var(--color-precision)" radius={4} />
        <Bar dataKey="recall" fill="var(--color-recall)" radius={4} />
      </BarChart>
    </ChartContainer>
  )
}

export function SpeedChart() {
  return (
    <ChartContainer config={speedConfig} className="h-[340px] w-full">
      <LineChart accessibilityLayer data={speedData} margin={{ top: 8, left: 4, right: 12 }}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="model"
          tickLine={false}
          axisLine={false}
          tickMargin={10}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          width={36}
        />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Line
          dataKey="fps"
          type="monotone"
          stroke="var(--color-fps)"
          strokeWidth={2.5}
          dot={{ r: 5, fill: 'var(--color-fps)' }}
        />
      </LineChart>
    </ChartContainer>
  )
}
