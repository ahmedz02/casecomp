'use client'

import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { lamarJackson, joshAllen } from '@/data/playerStats'
import AnimateOnScroll from './AnimateOnScroll'

interface Slide {
  title: string
  stat: string
  lamarValue: string | number
  joshValue: string | number
  advantage: 'lamar' | 'josh'
  description: string
  highlight?: string
}

const slides: Slide[] = [
  {
    title: 'Passer Rating',
    stat: 'Passer Rating',
    lamarValue: Math.round(lamarJackson.passerRating),
    joshValue: Math.round(joshAllen.passerRating),
    advantage: 'lamar',
    description: 'Lamar\'s elite efficiency',
    highlight: `${Math.round(lamarJackson.passerRating - joshAllen.passerRating)} point advantage`
  },
  {
    title: 'Total Touchdowns',
    stat: 'Total TDs',
    lamarValue: lamarJackson.totalTDs,
    joshValue: joshAllen.totalTDs,
    advantage: 'lamar',
    description: 'More production',
    highlight: `${lamarJackson.totalTDs - joshAllen.totalTDs} more touchdowns`
  },
  {
    title: 'Interceptions',
    stat: 'Interceptions',
    lamarValue: lamarJackson.interceptions,
    joshValue: joshAllen.interceptions,
    advantage: 'lamar',
    description: 'Superior ball security',
    highlight: `${joshAllen.interceptions - lamarJackson.interceptions} fewer interceptions`
  },
  {
    title: 'Total Yards',
    stat: 'Total Yards',
    lamarValue: lamarJackson.totalYards.toLocaleString(),
    joshValue: joshAllen.totalYards.toLocaleString(),
    advantage: 'lamar',
    description: 'More total offense',
    highlight: `${(lamarJackson.totalYards - joshAllen.totalYards).toLocaleString()} more yards`
  },
  {
    title: 'Team Record',
    stat: 'Win Record',
    lamarValue: lamarJackson.record,
    joshValue: joshAllen.record,
    advantage: 'lamar',
    description: 'Better team success',
    highlight: `${lamarJackson.wins - joshAllen.wins} more wins`
  },
  {
    title: 'Completion Percentage',
    stat: 'Completion %',
    lamarValue: `${Math.round(lamarJackson.completionPercentage)}%`,
    joshValue: `${Math.round(joshAllen.completionPercentage)}%`,
    advantage: 'lamar',
    description: 'Higher accuracy',
    highlight: `${Math.round(lamarJackson.completionPercentage - joshAllen.completionPercentage)}% better`
  }
]

export default function StatsSlideshow() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000) // 5 seconds per slide

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
    setIsAutoPlaying(false)
  }

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
    setIsAutoPlaying(false)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
    setIsAutoPlaying(false)
  }

  const currentSlideData = slides[currentSlide]

  return (
    <AnimateOnScroll delay={0} direction="up">
      <div className="bg-gradient-to-br from-gray-900 via-purple-900/20 to-black rounded-2xl shadow-2xl p-8 border-2 border-purple-500/50 glow-purple">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-white text-glow-purple">Key Facts</h2>
          <div className="flex items-center gap-2">
            <button
              onClick={prevSlide}
              className="p-2 rounded-lg bg-purple-500/20 hover:bg-purple-500/40 border border-purple-500/50 transition-all"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-5 h-5 text-purple-300" />
            </button>
            <span className="text-purple-300 text-sm px-3">
              {currentSlide + 1} / {slides.length}
            </span>
            <button
              onClick={nextSlide}
              className="p-2 rounded-lg bg-purple-500/20 hover:bg-purple-500/40 border border-purple-500/50 transition-all"
              aria-label="Next slide"
            >
              <ChevronRight className="w-5 h-5 text-purple-300" />
            </button>
          </div>
        </div>

        {/* Slide Content */}
        <div className="relative min-h-[400px] mb-6">
          <div
            key={currentSlide}
            className="animate-fade-in"
          >
            <div className="text-center mb-8">
              <h3 className="text-4xl font-bold text-purple-300 mb-2">{currentSlideData.title}</h3>
              <p className="text-gray-400 text-lg">{currentSlideData.description}</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              {/* Lamar Jackson */}
              <div className={`bg-gradient-to-br from-purple-900/60 to-purple-800/40 rounded-xl p-6 border-2 ${
                currentSlideData.advantage === 'lamar' 
                  ? 'border-yellow-400/70 glow-purple' 
                  : 'border-purple-500/50'
              } transition-all`}>
                <div className="text-center">
                  <div className="text-sm text-purple-300 mb-2">Lamar Jackson</div>
                  <div className="text-5xl font-bold text-white mb-2">{currentSlideData.lamarValue}</div>
                  <div className="text-xs text-purple-200">{currentSlideData.stat}</div>
                  {currentSlideData.advantage === 'lamar' && (
                    <div className="mt-3 text-xs bg-yellow-400/20 text-yellow-300 px-3 py-1 rounded-full inline-block">
                      ✓ Advantage
                    </div>
                  )}
                </div>
              </div>

              {/* Josh Allen */}
              <div className={`bg-gradient-to-br from-blue-900/50 to-blue-800/40 rounded-xl p-6 border-2 ${
                currentSlideData.advantage === 'josh' 
                  ? 'border-yellow-400/70' 
                  : 'border-blue-500/50'
              } transition-all`}>
                <div className="text-center">
                  <div className="text-sm text-blue-300 mb-2">Josh Allen</div>
                  <div className="text-5xl font-bold text-white mb-2">{currentSlideData.joshValue}</div>
                  <div className="text-xs text-blue-200">{currentSlideData.stat}</div>
                  {currentSlideData.advantage === 'josh' && (
                    <div className="mt-3 text-xs bg-yellow-400/20 text-yellow-300 px-3 py-1 rounded-full inline-block">
                      ✓ Advantage
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Highlight */}
            <div className="bg-gradient-to-r from-purple-900/80 to-purple-800/60 rounded-xl p-6 border-2 border-purple-500/50 text-center">
              <div className="text-2xl font-bold text-white mb-2">
                {currentSlideData.highlight}
              </div>
              <div className="text-purple-200">
                Lamar Jackson leads in this critical category
              </div>
            </div>
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="flex justify-center gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`h-2 rounded-full transition-all ${
                index === currentSlide
                  ? 'bg-purple-400 w-8'
                  : 'bg-gray-600 w-2 hover:bg-gray-500'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Auto-play indicator */}
        <div className="mt-4 text-center">
          <button
            onClick={() => setIsAutoPlaying(!isAutoPlaying)}
            className="text-xs text-purple-400 hover:text-purple-300 transition-colors"
          >
            {isAutoPlaying ? '⏸ Pause' : '▶ Resume'} auto-play
          </button>
        </div>
      </div>
    </AnimateOnScroll>
  )
}
