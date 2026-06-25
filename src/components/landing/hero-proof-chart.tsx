import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

import { CHART_COLORS } from './chart-tokens'

const chartData = [
  { name: 'Siswa Aktif', value: 24 },
  { name: 'Sesi Selesai', value: 18 },
  { name: 'Kandidat DUDI', value: 8 },
  { name: 'Lowongan', value: 5 },
] as const

export function HeroProofChart() {
  return (
    <div className="relative">
      <ResponsiveContainer width="100%" height={180}>
        <BarChart data={[...chartData]} layout="vertical" margin={{ left: 0, right: 12 }}>
          <CartesianGrid strokeDasharray="3 3" horizontal={false} />
          <XAxis type="number" tickLine={false} axisLine={false} tick={{ fontSize: 12 }} />
          <YAxis
            type="category"
            dataKey="name"
            tickLine={false}
            axisLine={false}
            width={90}
            tick={{ fontSize: 12 }}
          />
          <Tooltip
            contentStyle={{
              borderRadius: 8,
              fontSize: 12,
              border: '1px solid var(--border)',
            }}
          />
          <Bar dataKey="value" fill={CHART_COLORS.secondary} radius={[0, 6, 6, 0]} />
        </BarChart>
      </ResponsiveContainer>
      {/* SR fallback */}
      <dl className="sr-only">
        {chartData.map((d) => (
          <span key={d.name}>
            {d.name}: {d.value}
          </span>
        ))}
      </dl>
    </div>
  )
}
