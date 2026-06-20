'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { CountdownTimer } from './CountdownTimer'
import { Home, Bath, CheckCircle2, Clock, Star } from 'lucide-react'

type ChallengeStatus = 'idle' | 'off_work' | 'arrived' | 'showering' | 'completed' | 'failed'

interface ChallengeCardProps {
  status: ChallengeStatus
  onAction: (action: string) => void
  timeRemaining?: number
  duration?: number
  resultTime?: number
}

export function ChallengeCard({
  status,
  onAction,
  timeRemaining = 1800,
  duration = 1800,
  resultTime,
}: ChallengeCardProps) {
  const getStatusMessage = () => {
    switch (status) {
      case 'idle':
        return '准备好了吗？下班后开始记录'
      case 'off_work':
        return '辛苦了！回家路上注意安全'
      case 'arrived':
        return '欢迎回家！30分钟内完成洗澡吧'
      case 'showering':
        return '挑战进行中...'
      case 'completed':
        return '太棒了！今天的挑战完成！'
      case 'failed':
        return '没关系，明天继续加油！'
    }
  }

  return (
    <Card className="bg-slate-800/50 border-slate-700 backdrop-blur overflow-hidden">
      <CardHeader className="text-center pb-2">
        <div className="flex items-center justify-center gap-2 text-violet-400 mb-2">
          <Home className="w-5 h-5" />
          <CardTitle className="text-lg">回家挑战</CardTitle>
        </div>
        <p className="text-slate-400 text-sm">{getStatusMessage()}</p>
      </CardHeader>

      <CardContent className="space-y-6">
        <AnimatePresence mode="wait">
          {/* Idle state */}
          {status === 'idle' && (
            <motion.div
              key="idle"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center py-4"
            >
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-slate-700 flex items-center justify-center">
                <Clock className="w-10 h-10 text-slate-400" />
              </div>
              <Button
                onClick={() => onAction('off_work')}
                className="bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white px-8"
              >
                我下班了 🎉
              </Button>
            </motion.div>
          )}

          {/* Off work state */}
          {status === 'off_work' && (
            <motion.div
              key="off_work"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center py-4"
            >
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-orange-500/20 to-yellow-500/20 flex items-center justify-center">
                <span className="text-4xl">🏠</span>
              </div>
              <p className="text-slate-300 mb-4">现在出发回家吧！</p>
              <Button
                onClick={() => onAction('arrived')}
                className="bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white px-8"
              >
                我到家了 🚪
              </Button>
            </motion.div>
          )}

          {/* Arrived/Showering state - Countdown */}
          {(status === 'arrived' || status === 'showering') && (
            <motion.div
              key="countdown"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <CountdownTimer
                duration={duration}
                onComplete={() => onAction('timeout')}
              />
              <div className="flex justify-center mt-4">
                <Button
                  onClick={() => onAction('shower_complete')}
                  size="lg"
                  className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white px-8 py-6 text-lg"
                >
                  <Bath className="w-5 h-5 mr-2" />
                  洗完澡了！
                </Button>
              </div>
            </motion.div>
          )}

          {/* Completed state */}
          {status === 'completed' && (
            <motion.div
              key="completed"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-4"
            >
              <motion.div
                className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-green-500/20 to-emerald-500/20 flex items-center justify-center"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 0.5 }}
              >
                <CheckCircle2 className="w-12 h-12 text-green-400" />
              </motion.div>
              <div className="flex items-center justify-center gap-2 text-green-400 mb-2">
                <Star className="w-5 h-5 fill-current" />
                <span className="text-xl font-bold">挑战成功！</span>
                <Star className="w-5 h-5 fill-current" />
              </div>
              {resultTime && (
                <p className="text-slate-400">
                  用时 {Math.floor(resultTime / 60)} 分 {resultTime % 60} 秒
                </p>
              )}
              <p className="text-violet-400 mt-2">+1 ⭐ 小星星</p>
            </motion.div>
          )}

          {/* Failed state */}
          {status === 'failed' && (
            <motion.div
              key="failed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-4"
            >
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-slate-700 flex items-center justify-center">
                <span className="text-4xl">💪</span>
              </div>
              <p className="text-slate-300 mb-2">没关系，今天已经很棒了！</p>
              <p className="text-slate-500 text-sm">明天继续加油，养成好习惯需要时间</p>
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  )
}
