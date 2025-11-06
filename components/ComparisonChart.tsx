'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts'

interface ComparisonChartProps {
  data: Array<{
    name: string;
    lamar: number;
    josh: number;
  }>;
  title: string;
}

export default function ComparisonChart({ data, title }: ComparisonChartProps) {
  const chartData = data.map(item => ({
    name: item.name,
    'Lamar Jackson': item.lamar,
    'Josh Allen': item.josh,
  }));

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-gray-100">
      <h3 className="text-xl font-bold text-gray-800 mb-6">{title}</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="name" stroke="#6b7280" />
          <YAxis stroke="#6b7280" />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#fff',
              border: '1px solid #e5e7eb',
              borderRadius: '8px'
            }}
          />
          <Legend />
          <Bar dataKey="Lamar Jackson" fill="#9333ea" radius={[8, 8, 0, 0]} />
          <Bar dataKey="Josh Allen" fill="#3b82f6" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
