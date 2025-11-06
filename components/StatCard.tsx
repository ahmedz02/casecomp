'use client'

import { TrendingUp } from 'lucide-react'
import { useState, useEffect } from 'react'
import AnimateOnScroll from './AnimateOnScroll'

interface StatCardProps {
  label: string;
  lamarValue: number | string;
  joshValue: number | string;
  higherIsBetter: boolean;
}

export default function StatCard({ label, lamarValue, joshValue, higherIsBetter }: StatCardProps) {
  const [lamarAnimated, setLamarAnimated] = useState(false)
  const [joshAnimated, setJoshAnimated] = useState(false)

  useEffect(() => {
    const timer1 = setTimeout(() => setLamarAnimated(true), 100)
    const timer2 = setTimeout(() => setJoshAnimated(true), 300)
    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
    }
  }, [])

  // Format function inside the component
  const formatValue = (value: number | string): string => {
    if (typeof value === 'string') return value;
    if (label.includes('%') || label.includes('Percentage')) {
      return `${value.toFixed(1)}%`;
    }
    return value.toFixed(1);
  };

  const lamarNum = typeof lamarValue === 'string' ? parseFloat(lamarValue) : lamarValue;
  const joshNum = typeof joshValue === 'string' ? parseFloat(joshValue) : joshValue;
  
  const lamarWins = higherIsBetter 
    ? lamarNum > joshNum 
    : lamarNum < joshNum;
  
  const difference = Math.abs(lamarNum - joshNum);
  const percentage = ((difference / Math.max(lamarNum, joshNum)) * 100).toFixed(1);

  return (
    <AnimateOnScroll delay={0} direction="up">
      <div className="bg-gradient-to-br from-gray-900 to-black rounded-xl shadow-2xl p-6 border-2 border-purple-500/30 hover:border-purple-500/70 hover:shadow-purple-500/20 hover:scale-105 transition-all duration-300 glow-purple cursor-pointer">
      <div className="text-sm font-medium text-purple-300 mb-4">{label}</div>
      
      <div className="space-y-4">
        {/* Lamar Jackson */}
        <div className={`flex items-center justify-between p-4 rounded-lg transition-all duration-500 ${lamarWins ? 'bg-gradient-to-r from-purple-900/60 to-purple-800/40 border-2 border-purple-500/70' : 'bg-gray-800/50 border-2 border-gray-700/50'} ${lamarAnimated ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}>
          <div className="flex items-center gap-3">
            <div className={`w-3 h-3 rounded-full transition-all duration-300 ${lamarWins ? 'bg-purple-400 shadow-lg shadow-purple-400/50 animate-pulse-slow' : 'bg-gray-500'}`}></div>
            <span className="font-semibold text-white">Lamar Jackson</span>
          </div>
          <div className="flex items-center gap-2">
            <span className={`text-2xl font-bold text-white transition-all duration-500 ${lamarAnimated ? 'scale-100' : 'scale-0'}`}>{formatValue(lamarValue)}</span>
            {lamarWins && <TrendingUp className={`w-5 h-5 text-purple-400 transition-all duration-500 ${lamarAnimated ? 'opacity-100 rotate-0' : 'opacity-0 rotate-180'}`} />}
          </div>
        </div>

        {/* Josh Allen */}
        <div className={`flex items-center justify-between p-4 rounded-lg transition-all duration-500 ${!lamarWins ? 'bg-gradient-to-r from-blue-900/50 to-blue-800/40 border-2 border-blue-500/70' : 'bg-gray-800/50 border-2 border-gray-700/50'} ${joshAnimated ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'}`}>
          <div className="flex items-center gap-3">
            <div className={`w-3 h-3 rounded-full transition-all duration-300 ${!lamarWins ? 'bg-blue-400 shadow-lg shadow-blue-400/50' : 'bg-gray-500'}`}></div>
            <span className="font-semibold text-gray-300">Josh Allen</span>
          </div>
          <div className="flex items-center gap-2">
            <span className={`text-2xl font-bold text-gray-200 transition-all duration-500 ${joshAnimated ? 'scale-100' : 'scale-0'}`}>{formatValue(joshValue)}</span>
            {!lamarWins && <TrendingUp className={`w-5 h-5 text-blue-400 transition-all duration-500 ${joshAnimated ? 'opacity-100 rotate-0' : 'opacity-0 rotate-180'}`} />}
          </div>
        </div>
      </div>

      {lamarWins && (
        <div className={`mt-4 text-sm text-purple-300 font-medium transition-all duration-700 delay-500 ${lamarAnimated && joshAnimated ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>
          ✓ Lamar leads by {formatValue(difference)} ({percentage}% better)
        </div>
      )}
      </div>
    </AnimateOnScroll>
  )
}
