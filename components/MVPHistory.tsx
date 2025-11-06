'use client'

import { lamarMVPComparison, mvpPatterns } from '@/data/mvpHistory'
import { lamarJackson } from '@/data/playerStats'
import AnimateOnScroll from './AnimateOnScroll'
import { Trophy, TrendingUp, Award } from 'lucide-react'

export default function MVPHistory() {
  return (
    <section className="mb-16">
      <AnimateOnScroll delay={0} direction="up">
        <h2 className="text-4xl font-bold text-white mb-2 text-center text-glow-purple">
          Historical MVP Context
        </h2>
      </AnimateOnScroll>
      <AnimateOnScroll delay={100} direction="up">
        <p className="text-purple-300 text-center mb-12 max-w-2xl mx-auto text-lg">
          How Lamar's 2024 season compares to his own MVP-winning seasons and historical patterns
        </p>
      </AnimateOnScroll>

      <div className="grid md:grid-cols-3 gap-6 mb-12">
        {/* Lamar 2019 MVP */}
        <AnimateOnScroll delay={0} direction="up">
          <div className="bg-gradient-to-br from-purple-900/60 to-purple-800/40 rounded-xl p-6 border-2 border-purple-500/50 glow-purple">
            <div className="flex items-center gap-2 mb-4">
              <Trophy className="w-6 h-6 text-yellow-400" />
              <h3 className="text-xl font-bold text-white">2019 MVP Season</h3>
            </div>
            <div className="space-y-3">
              <div className="bg-black/30 rounded-lg p-3 border border-purple-500/30">
                <div className="text-sm text-purple-300">Passer Rating</div>
                <div className="text-2xl font-bold text-white">113.3</div>
              </div>
              <div className="bg-black/30 rounded-lg p-3 border border-purple-500/30">
                <div className="text-sm text-purple-300">Record</div>
                <div className="text-2xl font-bold text-white">13-2</div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-black/30 rounded-lg p-3 border border-purple-500/30">
                  <div className="text-xs text-purple-300">Passing TDs</div>
                  <div className="text-xl font-bold text-white">36</div>
                </div>
                <div className="bg-black/30 rounded-lg p-3 border border-purple-500/30">
                  <div className="text-xs text-purple-300">Rushing TDs</div>
                  <div className="text-xl font-bold text-white">7</div>
                </div>
              </div>
              <p className="text-sm text-purple-200 mt-3">Historic rushing season</p>
            </div>
          </div>
        </AnimateOnScroll>

        {/* Lamar 2023 MVP */}
        <AnimateOnScroll delay={200} direction="up">
          <div className="bg-gradient-to-br from-purple-900/60 to-purple-800/40 rounded-xl p-6 border-2 border-purple-500/50 glow-purple">
            <div className="flex items-center gap-2 mb-4">
              <Trophy className="w-6 h-6 text-yellow-400" />
              <h3 className="text-xl font-bold text-white">2023 MVP Season</h3>
            </div>
            <div className="space-y-3">
              <div className="bg-black/30 rounded-lg p-3 border border-purple-500/30">
                <div className="text-sm text-purple-300">Passer Rating</div>
                <div className="text-2xl font-bold text-white">102.7</div>
              </div>
              <div className="bg-black/30 rounded-lg p-3 border border-purple-500/30">
                <div className="text-sm text-purple-300">Record</div>
                <div className="text-2xl font-bold text-white">13-3</div>
              </div>
              <div className="bg-black/30 rounded-lg p-3 border border-purple-500/30">
                <div className="text-sm text-purple-300">Passing TDs</div>
                <div className="text-2xl font-bold text-white">24</div>
              </div>
              <p className="text-sm text-purple-200 mt-3">Efficiency + dual-threat excellence</p>
            </div>
          </div>
        </AnimateOnScroll>

        {/* 2024 Season Comparison */}
        <AnimateOnScroll delay={400} direction="up">
          <div className="bg-gradient-to-br from-purple-900/60 to-purple-800/40 rounded-xl p-6 border-2 border-purple-500/70 glow-purple border-yellow-400/50">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-6 h-6 text-yellow-400" />
              <h3 className="text-xl font-bold text-white">2024 Season</h3>
              <span className="text-xs bg-yellow-400/20 text-yellow-300 px-2 py-1 rounded">Should Have Won</span>
            </div>
            
            {/* Lamar Jackson 2024 */}
            <div className="mb-4">
              <div className="text-sm font-semibold text-purple-300 mb-2">Lamar Jackson</div>
              <div className="mb-2">
                <div className="bg-black/30 rounded-lg p-2 border border-purple-500/30 mb-2">
                  <div className="text-xs text-purple-300">Passer Rating</div>
                  <div className="text-xl font-bold text-white">119.6</div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-black/30 rounded-lg p-2 border border-purple-500/30">
                    <div className="text-xs text-purple-300">Passing TDs</div>
                    <div className="text-lg font-bold text-white">41</div>
                  </div>
                  <div className="bg-black/30 rounded-lg p-2 border border-purple-500/30">
                    <div className="text-xs text-purple-300">Rushing TDs</div>
                    <div className="text-lg font-bold text-white">5</div>
                  </div>
                </div>
              </div>
              <div className="text-xs text-purple-400">Total: 46 TDs | 4 INTs</div>
            </div>

            {/* Josh Allen 2024 */}
            <div className="mb-4">
              <div className="text-sm font-semibold text-blue-300 mb-2">Josh Allen</div>
              <div className="mb-2">
                <div className="bg-black/30 rounded-lg p-2 border border-blue-500/30 mb-2">
                  <div className="text-xs text-blue-300">Passer Rating</div>
                  <div className="text-xl font-bold text-white">101.4</div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-black/30 rounded-lg p-2 border border-blue-500/30">
                    <div className="text-xs text-blue-300">Passing TDs</div>
                    <div className="text-lg font-bold text-white">28</div>
                  </div>
                  <div className="bg-black/30 rounded-lg p-2 border border-blue-500/30">
                    <div className="text-xs text-blue-300">Rushing TDs</div>
                    <div className="text-lg font-bold text-white">12</div>
                  </div>
                </div>
              </div>
              <div className="text-xs text-blue-400">Total: 40 TDs | 6 INTs</div>
            </div>

            <div className="mt-4 p-3 bg-purple-500/20 rounded-lg border border-purple-500/30">
              <p className="text-xs text-purple-200">
                <strong className="text-white">Key Insight:</strong> Lamar had MORE total TDs (46 vs 40) AND 
                superior efficiency (119.6 rating vs 101.4) with better ball security (4 INTs vs 6). 
                This proves efficiency and volume can coexist at an elite level.
              </p>
            </div>
          </div>
        </AnimateOnScroll>
      </div>

      {/* Historical MVP Patterns */}
      <AnimateOnScroll delay={600} direction="up">
        <div className="bg-gradient-to-br from-gray-900 via-purple-900/20 to-black rounded-2xl shadow-2xl p-8 border-2 border-purple-500/50 glow-purple">
          <h3 className="text-3xl font-bold text-white mb-6 text-center text-glow-purple">
            What Historical MVPs Tell Us
          </h3>
          
          <div className="grid md:grid-cols-3 gap-6">
            {/* Efficiency Pattern */}
            <div className="bg-black/40 rounded-xl p-6 border border-purple-500/30">
              <div className="flex items-center gap-2 mb-4">
                <Award className="w-6 h-6 text-purple-400" />
                <h4 className="text-lg font-bold text-purple-300">Efficiency Wins</h4>
              </div>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>• 2020-21: Rodgers (121.5 & 111.9 rating)</li>
                <li>• 2018: Mahomes (113.8 rating)</li>
                <li>• 2023: Lamar (102.7 rating)</li>
              </ul>
              <div className="mt-4 p-3 bg-purple-500/20 rounded-lg border border-purple-500/30">
                <p className="text-xs text-purple-200">
                  <strong className="text-white">2024:</strong> Lamar's 119.6 rating is 16.9 points higher than his MVP-winning 2023 season
                </p>
              </div>
            </div>

            {/* Team Success Pattern */}
            <div className="bg-black/40 rounded-xl p-6 border border-purple-500/30">
              <div className="flex items-center gap-2 mb-4">
                <Trophy className="w-6 h-6 text-purple-400" />
                <h4 className="text-lg font-bold text-purple-300">Team Success Matters</h4>
              </div>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>• 2019: Lamar (13-2 record)</li>
                <li>• 2020-21: Rodgers (13-3, 13-4)</li>
                <li>• 2023: Lamar (13-3 record)</li>
              </ul>
              <div className="mt-4 p-3 bg-purple-500/20 rounded-lg border border-purple-500/30">
                <p className="text-xs text-purple-200">
                  <strong className="text-white">2024:</strong> Lamar's 13-3 record bested Josh's 11-5
                </p>
              </div>
            </div>

            {/* Ball Security Pattern */}
            <div className="bg-black/40 rounded-xl p-6 border border-purple-500/30">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-6 h-6 text-purple-400" />
                <h4 className="text-lg font-bold text-purple-300">Ball Security Key</h4>
              </div>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>• Recent MVPs: Low turnovers</li>
                <li>• Efficiency over volume</li>
                <li>• Consistency valued</li>
              </ul>
              <div className="mt-4 p-3 bg-purple-500/20 rounded-lg border border-purple-500/30">
                <p className="text-xs text-purple-200">
                  <strong className="text-white">2024:</strong> Lamar had 4 interceptions vs. Josh's 6—superior ball security
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 bg-gradient-to-r from-purple-900/80 to-purple-800/60 rounded-xl p-6 border-2 border-purple-500/50">
            <h4 className="text-xl font-bold text-white mb-3">The Pattern is Clear</h4>
            <p className="text-purple-100 leading-relaxed">
              Over the last 20 years, MVP voters have consistently favored <strong className="text-white">efficiency, team success, and ball security</strong> over raw volume stats. 
              Lamar Jackson's 2024 season was even better than his MVP-winning 2023 campaign—119.6 passer rating (vs. 102.7 in 2023), 
              46 total touchdowns (vs. 29 in 2023), only 4 interceptions, and a 13-3 record. He achieved the rare combination of elite 
              volume AND efficiency, making him the clear statistical MVP.
            </p>
          </div>
        </div>
      </AnimateOnScroll>
    </section>
  )
}
