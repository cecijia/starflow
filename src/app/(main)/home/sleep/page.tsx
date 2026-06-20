'use client'

import { useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { MeditationTimer } from '@/components/sleep/MeditationTimer'
import { DailyReflection } from '@/components/sleep/DailyReflection'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { createClient } from '@/lib/supabase/client'
import type { Database } from '@/types/database'
import { Moon, Wind, MessageSquare, CheckCircle2, Star, Home } from 'lucide-react'

type SleepStep = 'prepare' | 'meditation' | 'reflection' | 'complete'

export default function SleepPage() {
  const router = useRouter()
  const supabase = createClient()
  const [step, setStep] = useState<SleepStep>('prepare')
  const [reflectionAnswers, setReflectionAnswers] = useState<string[]>([])

  const handleStartMeditation = () => {
    setStep('meditation')
  }

  const handleMeditationComplete = useCallback(() => {
    setStep('reflection')
  }, [])

  const handleMeditationExit = () => {
    setStep('prepare')
  }

  const handleReflectionComplete = async (answers: string[]) => {
    setReflectionAnswers(answers)
    await saveSleepRecord(answers)
    setStep('complete')
  }

  const handleReflectionSkip = async () => {
    await saveSleepRecord([])
    setStep('complete')
  }

  const saveSleepRecord = async (answers: string[]) => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const now = new Date()
    const today = now.toISOString().split('T')[0]

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await (supabase as any).from('daily_records').upsert({
      user_id: user.id,
      date: today,
      sleep_mode_time: now.toISOString(),
      meditation_completed: step === 'reflection',
      reflection_content: answers.join('\n'),
    }, {
      onConflict: 'user_id,date'
    })

    // Award a star
    await awardStar()
  }

  const awardStar = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data: assets } = await (supabase as any)
      .from('universe_assets')
      .select('*')
      .eq('user_id', user.id)
      .single()

    if (assets) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      await (supabase as any)
        .from('universe_assets')
        .update({
          small_star_count: assets.small_star_count + 1,
          total_stars_earned: assets.total_stars_earned + 1,
        })
        .eq('user_id', user.id)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-indigo-950 to-slate-900">
      <AnimatePresence mode="wait">
        {/* Step 1: Prepare */}
        {step === 'prepare' && (
          <motion.div
            key="prepare"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen flex flex-col items-center justify-center p-6"
          >
            <div className="w-full max-w-md space-y-6">
              {/* Header */}
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-500/20 mb-4">
                  <Moon className="w-8 h-8 text-blue-400" />
                </div>
                <h1 className="text-2xl font-bold text-white mb-2">睡眠准备</h1>
                <p className="text-slate-400">放松身心，准备进入梦乡</p>
              </div>

              {/* Step Cards */}
              <Card className="bg-slate-800/50 border-slate-700">
                <CardContent className="py-4">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-violet-500/20 flex items-center justify-center">
                      <Wind className="w-5 h-5 text-violet-400" />
                    </div>
                    <div>
                      <p className="text-white font-medium">5分钟冥想</p>
                      <p className="text-slate-500 text-sm">4-7-8呼吸法放松身心</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-800/50 border-slate-700">
                <CardContent className="py-4">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
                      <MessageSquare className="w-5 h-5 text-blue-400" />
                    </div>
                    <div>
                      <p className="text-white font-medium">每日反思</p>
                      <p className="text-slate-500 text-sm">记录今天的美好瞬间</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Start Button */}
              <Button
                onClick={handleStartMeditation}
                size="lg"
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white"
              >
                开始准备
              </Button>

              <Button
                variant="ghost"
                onClick={() => router.push('/home')}
                className="w-full text-slate-500"
              >
                返回首页
              </Button>
            </div>
          </motion.div>
        )}

        {/* Step 2: Meditation */}
        {step === 'meditation' && (
          <MeditationTimer
            duration={300} // 5 minutes
            onComplete={handleMeditationComplete}
            onExit={handleMeditationExit}
          />
        )}

        {/* Step 3: Reflection */}
        {step === 'reflection' && (
          <DailyReflection
            onComplete={handleReflectionComplete}
            onSkip={handleReflectionSkip}
          />
        )}

        {/* Step 4: Complete */}
        {step === 'complete' && (
          <motion.div
            key="complete"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="min-h-screen flex flex-col items-center justify-center p-6"
          >
            <div className="w-full max-w-md text-center space-y-6">
              <motion.div
                className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-green-500/20"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 0.5 }}
              >
                <CheckCircle2 className="w-12 h-12 text-green-400" />
              </motion.div>

              <div>
                <h1 className="text-2xl font-bold text-white mb-2">晚安！</h1>
                <p className="text-slate-400">今天的睡眠准备已完成</p>
              </div>

              <div className="flex items-center justify-center gap-2 text-violet-400">
                <Star className="w-5 h-5 fill-current" />
                <span className="text-lg">+1 ⭐ 小星星</span>
              </div>

              <Card className="bg-slate-800/30 border-slate-700/50">
                <CardContent className="py-4">
                  <p className="text-slate-400 text-sm">
                    🌙 放下手机，闭上眼睛，让身体完全放松...
                  </p>
                </CardContent>
              </Card>

              <Button
                onClick={() => router.push('/home')}
                size="lg"
                className="w-full bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500"
              >
                <Home className="w-5 h-5 mr-2" />
                返回首页
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
