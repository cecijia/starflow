'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

type BreathPhase = 'inhale' | 'hold' | 'exhale'

interface BreathingGuideProps {
  isActive: boolean
}

const PHASE_CONFIG = {
  inhale: { duration: 4, scale: 1.5, text: '吸气' },
  hold: { duration: 7, scale: 1.5, text: '屏息' },
  exhale: { duration: 8, scale: 1, text: '呼气' },
}

const PHASE_ORDER: BreathPhase[] = ['inhale', 'hold', 'exhale']

export function BreathingGuide({ isActive }: BreathingGuideProps) {
  const [phaseIndex, setPhaseIndex] = useState(0)
  const [countdown, setCountdown] = useState(4)

  const currentPhase = PHASE_ORDER[phaseIndex]
  const config = PHASE_CONFIG[currentPhase]

  useEffect(() => {
    if (!isActive) return

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          // Move to next phase
          setPhaseIndex((current) => (current + 1) % 3)
          return PHASE_CONFIG[PHASE_ORDER[(phaseIndex + 1) % 3]].duration
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [isActive, phaseIndex])

  return (
    <div className="flex flex-col items-center justify-center">
      {/* Breathing Circle */}
      <div className="relative w-48 h-48 flex items-center justify-center">
        {/* Outer glow */}
        <motion.div
          className="absolute w-40 h-40 rounded-full bg-gradient-to-br from-violet-500/20 to-purple-500/20 blur-xl"
          animate={{
            scale: config.scale,
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: config.duration,
            ease: 'easeInOut',
          }}
        />

        {/* Main circle */}
        <motion.div
          className="relative w-32 h-32 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-lg shadow-violet-500/25"
          animate={{
            scale: config.scale,
          }}
          transition={{
            duration: currentPhase === 'hold' ? 0.3 : config.duration,
            ease: currentPhase === 'exhale' ? 'easeOut' : 'easeInOut',
          }}
        >
          <div className="text-center">
            <motion.p
              className="text-white text-2xl font-light"
              key={currentPhase}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {config.text}
            </motion.p>
            <motion.p
              className="text-white/80 text-4xl font-bold mt-1"
              key={countdown}
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
            >
              {countdown}
            </motion.p>
          </div>
        </motion.div>
      </div>

      {/* Instructions */}
      <p className="text-slate-400 text-sm mt-6">
        4-7-8 呼吸法：吸气4秒，屏息7秒，呼气8秒
      </p>
    </div>
  )
}
