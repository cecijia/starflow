'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'

interface CountdownTimerProps {
  duration: number // 秒数
  onComplete: () => void
  isPaused?: boolean
}

export function CountdownTimer({ duration, onComplete, isPaused = false }: CountdownTimerProps) {
  const [timeRemaining, setTimeRemaining] = useState(duration)
  const [isWarning, setIsWarning] = useState(false)

  useEffect(() => {
    if (isPaused || timeRemaining <= 0) return

    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        const newTime = prev - 1
        if (newTime <= 300 && newTime > 0) {
          setIsWarning(true)
        }
        if (newTime <= 0) {
          onComplete()
          return 0
        }
        return newTime
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [isPaused, timeRemaining, onComplete])

  const formatTime = useCallback((seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }, [])

  const progress = ((duration - timeRemaining) / duration) * 100

  return (
    <div className="relative flex flex-col items-center justify-center py-8">
      {/* Progress Ring */}
      <div className="relative w-48 h-48">
        <svg className="w-full h-full transform -rotate-90">
          {/* Background circle */}
          <circle
            cx="96"
            cy="96"
            r="88"
            stroke="currentColor"
            strokeWidth="8"
            fill="none"
            className="text-slate-700"
          />
          {/* Progress circle */}
          <motion.circle
            cx="96"
            cy="96"
            r="88"
            stroke="currentColor"
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
            className={isWarning ? 'text-red-500' : 'text-violet-500'}
            initial={{ strokeDasharray: '553', strokeDashoffset: '553' }}
            animate={{
              strokeDashoffset: 553 - (553 * progress) / 100,
            }}
            transition={{ duration: 0.5 }}
          />
        </svg>

        {/* Time display */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.span
            className={`text-5xl font-mono font-bold ${isWarning ? 'text-red-400' : 'text-white'}`}
            animate={isWarning ? { scale: [1, 1.05, 1] } : {}}
            transition={{ repeat: Infinity, duration: 1 }}
          >
            {formatTime(timeRemaining)}
          </motion.span>
        </div>
      </div>

      {/* Status text */}
      <motion.p
        className={`mt-4 text-lg ${isWarning ? 'text-red-400' : 'text-slate-400'}`}
        animate={isWarning ? { opacity: [1, 0.5, 1] } : {}}
        transition={{ repeat: Infinity, duration: 1.5 }}
      >
        {isWarning ? '⚠️ 时间不多了！' : '保持专注，你可以的！'}
      </motion.p>

      {/* Progress bar for mobile */}
      <div className="w-full max-w-xs mt-6 h-2 bg-slate-700 rounded-full overflow-hidden">
        <motion.div
          className={`h-full rounded-full ${isWarning ? 'bg-red-500' : 'bg-gradient-to-r from-violet-500 to-purple-500'}`}
          initial={{ width: '0%' }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>
    </div>
  )
}
