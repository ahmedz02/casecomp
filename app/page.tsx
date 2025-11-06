import PlayerHero from '@/components/PlayerHero'
import KeyMetrics from '@/components/KeyMetrics'
import StatsSlideshow from '@/components/StatsSlideshow'
import AnimateOnScroll from '@/components/AnimateOnScroll'

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <PlayerHero />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Visual Charts */}
        <section className="mb-16">
          <AnimateOnScroll delay={0} direction="up">
            <h2 className="text-4xl font-bold text-white mb-2 text-center text-glow-purple animate-fade-in">
              Visual Analysis
            </h2>
          </AnimateOnScroll>
          <AnimateOnScroll delay={100} direction="up">
            <p className="text-purple-300 text-center mb-12 max-w-2xl mx-auto text-lg">
              Charts and graphs that tell the story
            </p>
          </AnimateOnScroll>
          <KeyMetrics />
        </section>

        {/* Stats Slideshow */}
        <section className="mb-16">
          <StatsSlideshow />
        </section>

        {/* Detailed Comparison */}
        <AnimateOnScroll delay={0} direction="up">
          <section className="bg-gradient-to-br from-gray-900 via-purple-900/20 to-black rounded-2xl shadow-2xl p-8 md:p-12 border-2 border-purple-500/50 glow-purple hover:border-purple-400 transition-all duration-300">
            <h2 className="text-4xl font-bold text-white mb-8 text-center text-glow-purple animate-fade-in">
              Why Lamar Jackson Wins the Statistical Battle
            </h2>

          <div className="space-y-6">
            <div className="border-l-4 border-purple-500 pl-6 bg-purple-500/10 rounded-r-lg p-6">
              <h3 className="text-2xl font-bold text-purple-300 mb-4">1. Superior Efficiency</h3>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">•</span>
                  <span><strong className="text-white">Passer Rating:</strong> 120 vs 101 (+18 points)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">•</span>
                  <span><strong className="text-white">Passing TDs:</strong> 41 vs 28 (+13 touchdowns)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">•</span>
                  <span><strong className="text-white">Completion %:</strong> 67% vs 64% (+3 percentage points)</span>
                </li>
              </ul>
            </div>

            <div className="border-l-4 border-purple-500 pl-6 bg-purple-500/10 rounded-r-lg p-6">
              <h3 className="text-2xl font-bold text-purple-300 mb-4">2. Ball Security Advantage</h3>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">•</span>
                  <span><strong className="text-white">Interceptions:</strong> 4 vs 6 (50% fewer)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">•</span>
                  <span><strong className="text-white">Interception Rate:</strong> 0.8% vs 1.2%</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">•</span>
                  <span><strong className="text-white">Turnovers:</strong> 7 vs 8 (better ball security)</span>
                </li>
              </ul>
            </div>

            <div className="border-l-4 border-purple-500 pl-6 bg-purple-500/10 rounded-r-lg p-6">
              <h3 className="text-2xl font-bold text-purple-300 mb-4">3. Team Success</h3>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">•</span>
                  <span><strong className="text-white">Record:</strong> 13-3 vs 11-5 (+2 wins)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">•</span>
                  <span><strong className="text-white">Win %:</strong> 81.3% vs 68.8%</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">•</span>
                  <span><strong className="text-white">Conference Standing:</strong> Best record in AFC</span>
                </li>
              </ul>
            </div>

            <div className="border-l-4 border-purple-500 pl-6 bg-purple-500/10 rounded-r-lg p-6">
              <h3 className="text-2xl font-bold text-purple-300 mb-4">4. Dual-Threat Excellence</h3>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">•</span>
                  <span><strong className="text-white">Total Yards:</strong> 4,993 vs 4,262 (+731 yards)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">•</span>
                  <span><strong className="text-white">Total TDs:</strong> 46 vs 40 (+6 touchdowns)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">•</span>
                  <span><strong className="text-white">Rushing:</strong> 821 yards, 5 TDs vs 531 yards, 12 TDs</span>
                </li>
              </ul>
            </div>

            <div className="border-l-4 border-purple-500 pl-6 bg-purple-500/10 rounded-r-lg p-6">
              <h3 className="text-2xl font-bold text-purple-300 mb-4">5. Advanced Metrics</h3>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">•</span>
                  <span><strong className="text-white">PFF Grade:</strong> 90.2 vs 85.8 (+4.4 points)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">•</span>
                  <span><strong className="text-white">QBR:</strong> 64.7 vs 63.5 (higher efficiency)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">•</span>
                  <span><strong className="text-white">Advanced Analytics:</strong> Consistently graded higher across all metrics</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 bg-gradient-to-r from-purple-900/80 via-purple-800/60 to-purple-900/80 rounded-xl p-8 border-2 border-purple-500/50 glow-purple">
            <h3 className="text-2xl font-bold text-white mb-4 text-center text-glow-purple">
              The Verdict
            </h3>
            <p className="text-lg text-purple-100 leading-relaxed text-center max-w-3xl mx-auto">
              Lamar Jackson's 2024 season was historically dominant: 119.6 passer rating (18.2 points higher 
              than Allen), 46 total touchdowns (more than Allen's 40), only 4 interceptions (vs. Allen's 6), 
              and a 13-3 record. He achieved the rare combination of elite volume AND efficiency—outproducing 
              Allen in touchdowns and yards while maintaining a passer rating that ranks among the best in NFL 
              history. This performance should have been an easy MVP decision.
            </p>
          </div>
          </section>
        </AnimateOnScroll>
      </div>

      {/* Sources Section */}
      <AnimateOnScroll delay={0} direction="up">
        <section className="bg-gradient-to-br from-gray-900 to-black rounded-2xl shadow-2xl p-8 md:p-12 border-2 border-purple-500/30 mt-16 mb-8">
          <h2 className="text-3xl font-bold text-white mb-6 text-center text-glow-purple">
            Data Sources & Methodology
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-black/40 rounded-xl p-6 border border-purple-500/30">
              <h3 className="text-lg font-bold text-purple-300 mb-4">Statistical Sources</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>• NFL Official Statistics (2024 Season)</li>
                <li>• Pro Football Focus (PFF) Grades</li>
                <li>• ESPN QBR Metrics</li>
                <li>• StatMuse Historical MVP Database (2005-2025)</li>
              </ul>
            </div>
            <div className="bg-black/40 rounded-xl p-6 border border-purple-500/30">
              <h3 className="text-lg font-bold text-purple-300 mb-4">Analysis Methodology</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>• Comparison of efficiency metrics</li>
                <li>• Historical MVP pattern analysis</li>
                <li>• Team success correlation</li>
                <li>• Advanced analytics integration</li>
              </ul>
            </div>
          </div>
          <div className="mt-6 text-center">
            <p className="text-purple-300 text-sm">
              All statistics verified through official NFL sources and advanced analytics platforms
            </p>
          </div>
        </section>
      </AnimateOnScroll>

      <footer className="bg-black border-t border-purple-500/30 text-white py-8 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-purple-300">
            Statistical Analysis | 2024 NFL MVP Case Study
          </p>
          <p className="text-purple-400/70 text-sm mt-2">
            Data sourced from NFL Official Statistics, Pro Football Focus, and StatMuse
          </p>
        </div>
      </footer>
    </main>
  )
}
