'use client'

import { lamarJackson, joshAllen } from '@/data/playerStats'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend, Cell } from 'recharts'
import { useState, useEffect } from 'react'
import AnimateOnScroll from './AnimateOnScroll'

export default function KeyMetrics() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100)
    return () => clearTimeout(timer)
  }, [])

  const efficiencyData = [
    { stat: 'Passer\nRating', lamar: lamarJackson.passerRating, josh: joshAllen.passerRating },
    { stat: 'Completion\n%', lamar: lamarJackson.completionPercentage, josh: joshAllen.completionPercentage },
    { stat: 'QBR', lamar: lamarJackson.qbr, josh: joshAllen.qbr },
    { stat: 'PFF\nGrade', lamar: lamarJackson.pffGrade, josh: joshAllen.pffGrade },
  ];

  const ballSecurityData = [
    { stat: 'INT', lamar: lamarJackson.interceptions, josh: joshAllen.interceptions },
    { stat: 'Turnovers', lamar: lamarJackson.turnovers, josh: joshAllen.turnovers },
  ];

  const radarData = [
    { category: 'Efficiency', lamar: 85, josh: 78 },
    { category: 'Ball Security', lamar: 92, josh: 75 },
    { category: 'Playmaking', lamar: 88, josh: 90 },
    { category: 'Team Success', lamar: 90, josh: 82 },
    { category: 'Consistency', lamar: 87, josh: 80 },
  ];

  return (
    <div className="space-y-8">
      {/* Efficiency Metrics */}
      <AnimateOnScroll delay={0} direction="up">
        <div className="bg-gradient-to-br from-gray-900 to-black rounded-xl shadow-2xl p-6 border-2 border-purple-500/30 glow-purple hover:border-purple-400 transition-all duration-300">
          <h3 className="text-xl font-bold text-purple-300 mb-6 animate-fade-in">Efficiency Metrics</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={efficiencyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#4b5563" />
              <XAxis dataKey="stat" stroke="#a78bfa" tick={{ fill: '#c4b5fd' }} />
              <YAxis stroke="#a78bfa" tick={{ fill: '#c4b5fd' }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'transparent',
                  border: 'none',
                  boxShadow: 'none'
                }}
                labelStyle={{
                  color: '#c4b5fd',
                  fontWeight: 'bold'
                }}
                itemStyle={{
                  color: '#fff'
                }}
                cursor={{ fill: 'rgba(147, 51, 234, 0.1)' }}
                animationDuration={300}
              />
              <Legend wrapperStyle={{ color: '#e5e7eb' }} />
              <Bar 
                dataKey="lamar" 
                fill="#9333ea" 
                name="Lamar Jackson" 
                radius={[8, 8, 0, 0]}
                animationDuration={1500}
                animationBegin={0}
              >
                {efficiencyData.map((entry, index) => (
                  <Cell key={`cell-lamar-${index}`} fill="#9333ea" />
                ))}
              </Bar>
              <Bar 
                dataKey="josh" 
                fill="#00338D" 
                name="Josh Allen" 
                radius={[8, 8, 0, 0]}
                animationDuration={1500}
                animationBegin={200}
              >
                {efficiencyData.map((entry, index) => (
                  <Cell key={`cell-josh-${index}`} fill="#00338D" />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </AnimateOnScroll>

      {/* Ball Security */}
      <AnimateOnScroll delay={200} direction="up">
        <div className="bg-gradient-to-br from-gray-900 to-black rounded-xl shadow-2xl p-6 border-2 border-purple-500/30 glow-purple hover:border-purple-400 transition-all duration-300">
          <h3 className="text-xl font-bold text-purple-300 mb-6 animate-fade-in">Ball Security (Lower is Better)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={ballSecurityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#4b5563" />
              <XAxis dataKey="stat" stroke="#a78bfa" tick={{ fill: '#c4b5fd' }} />
              <YAxis stroke="#a78bfa" tick={{ fill: '#c4b5fd' }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'transparent',
                  border: 'none',
                  boxShadow: 'none'
                }}
                labelStyle={{
                  color: '#c4b5fd',
                  fontWeight: 'bold'
                }}
                itemStyle={{
                  color: '#fff'
                }}
                cursor={{ fill: 'rgba(147, 51, 234, 0.1)' }}
                animationDuration={300}
              />
              <Legend wrapperStyle={{ color: '#e5e7eb' }} />
              <Bar 
                dataKey="lamar" 
                fill="#9333ea" 
                name="Lamar Jackson" 
                radius={[8, 8, 0, 0]}
                animationDuration={1500}
                animationBegin={0}
              />
              <Bar 
                dataKey="josh" 
                fill="#00338D" 
                name="Josh Allen" 
                radius={[8, 8, 0, 0]}
                animationDuration={1500}
                animationBegin={200}
              />
            </BarChart>
          </ResponsiveContainer>
          <div className={`mt-4 text-sm text-purple-300 font-medium transition-all duration-700 delay-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>
            ✓ Lamar had {joshAllen.interceptions - lamarJackson.interceptions} fewer interceptions ({((joshAllen.interceptions - lamarJackson.interceptions) / joshAllen.interceptions * 100).toFixed(0)}% better ball security)
          </div>
        </div>
      </AnimateOnScroll>

      {/* Radar Chart */}
      <AnimateOnScroll delay={400} direction="up">
        <div className="bg-gradient-to-br from-gray-900 to-black rounded-xl shadow-2xl p-6 border-2 border-purple-500/30 glow-purple hover:border-purple-400 transition-all duration-300">
          <h3 className="text-xl font-bold text-purple-300 mb-6 animate-fade-in">Overall Comparison</h3>
          <ResponsiveContainer width="100%" height={400}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#4b5563" />
              <PolarAngleAxis dataKey="category" stroke="#a78bfa" tick={{ fill: '#c4b5fd' }} />
              <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="#a78bfa" tick={{ fill: '#c4b5fd' }} />
              <Radar 
                name="Lamar Jackson" 
                dataKey="lamar" 
                stroke="#9333ea" 
                fill="#9333ea" 
                fillOpacity={0.6}
                animationDuration={2000}
                animationBegin={0}
              />
              <Radar 
                name="Josh Allen" 
                dataKey="josh" 
                stroke="#00338D" 
                fill="#00338D" 
                fillOpacity={0.5}
                animationDuration={2000}
                animationBegin={300}
              />
              <Legend wrapperStyle={{ color: '#e5e7eb' }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'transparent',
                  border: 'none',
                  boxShadow: 'none'
                }}
                labelStyle={{
                  color: '#c4b5fd',
                  fontWeight: 'bold'
                }}
                itemStyle={{
                  color: '#fff'
                }}
                cursor={{ fill: 'rgba(147, 51, 234, 0.1)' }}
                animationDuration={300}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </AnimateOnScroll>
    </div>
  )
}
