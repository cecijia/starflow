'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { BreathingGuide } from './BreathingGuide'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Volume2, VolumeX } from 'lucide-react'

interface MeditationTimerProps {
  duration: number // 秒数，默认 300 (5分钟)
  onComplete: () => void
  onExit: () => void
}

export function MeditationTimer({ duration, onComplete, onExit }: MeditationTimerProps) {
  const [timeRemaining, setTimeRemaining] = useState(duration)
  const [isSoundOn, setIsSoundOn] = useState(false)

  useEffect(() => {
    if (timeRemaining <= 0) {
      onComplete()
      return
    }

    const timer = setInterval(() => {
      setTimeRemaining((prev) => prev - 1)
    }, 1000)

    return () => clearInterval(timer)
  }, [timeRemaining, onComplete])

  const formatTime = useCallback((seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }, [])

  const progress = ((duration - timeRemaining) / duration) * 100

  return (
    <div className="fixed inset-0 bg-gradient-to-b from-slate-900 via-indigo-950 to-slate-900 flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between p-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={onExit}
          className="text-slate-400 hover:text-white"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          退出
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsSoundOn(!isSoundOn)}
          className="text-slate-400 hover:text-white"
        >
          {isSoundOn ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
        </Button>
      </header>

      {/* Timer Display */}
      <div className="flex-shrink-0 text-center py-4">
        <motion.p
          className="text-5xl font-mono text-white/90"
          animate={{ opacity: [1, 0.7, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {formatTime(timeRemaining)}
        </motion.p>
        <p className="text-slate-500 mt-2">剩余时间</p>
      </div>

      {/* Breathing Guide */}
      <div className="flex-1 flex items-center justify-center">
        <BreathingGuide isActive={timeRemaining > 0} />
      </div>

      {/* Progress Bar */}
      <div className="px-8 pb-8">
        <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-violet-500 to-purple-500 rounded-full"
            initial={{ width: '0%' }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
        <p className="text-center text-slate-600 text-sm mt-4">
          专注于呼吸，让思绪平静下来
        </p>
      </div>
    </div>
  )
}
