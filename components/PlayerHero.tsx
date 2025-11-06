'use client'

import { lamarJackson, joshAllen } from '@/data/playerStats'
import { Trophy, Award, Target } from 'lucide-react'
import { useState, useEffect } from 'react'
import AnimateOnScroll from './AnimateOnScroll'

export default function PlayerHero() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <div className="bg-gradient-to-br from-black via-purple-900/40 to-black text-white py-16 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(147,51,234,0.3),transparent_50%)] animate-pulse-slow"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className={`text-center mb-12 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h1 className="text-5xl md:text-6xl font-bold mb-4 text-glow-purple animate-fade-in">
            Debunking a Narrative MVP of 2024
          </h1>
          <p className="text-xl md:text-2xl text-purple-300 max-w-3xl mx-auto animate-slide-up">
            A data-driven analysis debunking the narrative and proving why Lamar Jackson was the statistical MVP
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mt-12">
          {/* Lamar Jackson Card */}
          <AnimateOnScroll delay={0} direction="left">
            <div className="bg-gradient-to-br from-purple-900/60 to-purple-800/40 backdrop-blur-lg rounded-2xl p-8 border-2 border-purple-500/50 glow-purple hover:border-purple-400 hover:scale-105 transition-all duration-300 cursor-pointer">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-3xl font-bold">{lamarJackson.name}</h2>
                <p className="text-purple-200">{lamarJackson.team}</p>
              </div>
              <Trophy className="w-12 h-12 text-yellow-400" />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-black/30 rounded-lg p-4 border border-purple-500/30">
                <div className="text-sm text-purple-300 mb-1">Record</div>
                <div className="text-2xl font-bold text-white">{lamarJackson.record}</div>
              </div>
              <div className="bg-black/30 rounded-lg p-4 border border-purple-500/30">
                <div className="text-sm text-purple-300 mb-1">Passer Rating</div>
                <div className="text-2xl font-bold text-white">{lamarJackson.passerRating}</div>
              </div>
              <div className="bg-black/30 rounded-lg p-4 border border-purple-500/30">
                <div className="text-sm text-purple-300 mb-1">Total TDs</div>
                <div className="text-2xl font-bold text-white">{lamarJackson.totalTDs}</div>
              </div>
              <div className="bg-black/30 rounded-lg p-4 border border-purple-500/30">
                <div className="text-sm text-purple-300 mb-1">Interceptions</div>
                <div className="text-2xl font-bold text-white">{lamarJackson.interceptions}</div>
              </div>
            </div>
            </div>
          </AnimateOnScroll>

          {/* Josh Allen Card */}
          <AnimateOnScroll delay={200} direction="right">
            <div className="bg-gradient-to-br from-blue-900/70 via-blue-800/60 to-red-900/40 backdrop-blur-lg rounded-2xl p-8 border-2 border-blue-500/50 hover:border-blue-400 hover:scale-105 transition-all duration-300 cursor-pointer" style={{ boxShadow: '0 0 20px rgba(0, 51, 141, 0.4), 0 0 40px rgba(0, 51, 141, 0.2)' }}>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-3xl font-bold">{joshAllen.name}</h2>
                <p className="text-blue-200">{joshAllen.team}</p>
              </div>
              <Award className="w-12 h-12 text-red-400" />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-black/30 rounded-lg p-4 border border-blue-500/40">
                <div className="text-sm text-blue-300 mb-1">Record</div>
                <div className="text-2xl font-bold text-white">{joshAllen.record}</div>
              </div>
              <div className="bg-black/30 rounded-lg p-4 border border-blue-500/40">
                <div className="text-sm text-blue-300 mb-1">Passer Rating</div>
                <div className="text-2xl font-bold text-white">{joshAllen.passerRating}</div>
              </div>
              <div className="bg-black/30 rounded-lg p-4 border border-blue-500/40">
                <div className="text-sm text-blue-300 mb-1">Total TDs</div>
                <div className="text-2xl font-bold text-white">{joshAllen.totalTDs}</div>
              </div>
              <div className="bg-black/30 rounded-lg p-4 border border-blue-500/40">
                <div className="text-sm text-blue-300 mb-1">Turnovers</div>
                <div className="text-2xl font-bold text-white">{joshAllen.turnovers}</div>
              </div>
            </div>
            </div>
          </AnimateOnScroll>
        </div>

        {/* Key Argument */}
        <AnimateOnScroll delay={400} direction="up">
          <div className="mt-12 bg-gradient-to-br from-purple-900/60 to-purple-800/40 backdrop-blur-lg rounded-2xl p-8 border-2 border-purple-500/50 glow-purple hover:border-purple-400 transition-all duration-300">
          <div className="flex items-start gap-4">
            <Target className="w-8 h-8 text-yellow-400 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-2xl font-bold mb-4 text-white">The Statistical Case</h3>
              <div className="space-y-3 text-purple-100">
                <div className="flex items-center gap-3">
                  <span className="text-purple-400">•</span>
                  <span><strong className="text-white">Passer Rating:</strong> 120 vs 101 (+18)</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-purple-400">•</span>
                  <span><strong className="text-white">Total TDs:</strong> 46 vs 40 (+6)</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-purple-400">•</span>
                  <span><strong className="text-white">Interceptions:</strong> 4 vs 6 (50% fewer)</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-purple-400">•</span>
                  <span><strong className="text-white">Record:</strong> 13-3 vs 11-5</span>
                </div>
              </div>
            </div>
          </div>
          </div>
        </AnimateOnScroll>
      </div>
    </div>
  )
}
