'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Sparkles, ArrowRight, SkipForward } from 'lucide-react'

const REFLECTION_QUESTIONS = [
  "今天有个小瞬间让我笑了...",
  "想一下，今天有件挺不错的事...",
  "嘿，今天其实还挺有收获的...",
  "要谢谢今天的自己，因为...",
  "今天学到的一件小事...",
  "明天要是能...就更好了",
  "今天最舒服的时刻是...",
  "给自己点个赞，因为今天...",
]

interface DailyReflectionProps {
  onComplete: (answers: string[]) => void
  onSkip: () => void
}

export function DailyReflection({ onComplete, onSkip }: DailyReflectionProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<string[]>([])
  const [currentAnswer, setCurrentAnswer] = useState('')

  // 随机选择3个问题
  const selectedQuestions = REFLECTION_QUESTIONS
    .sort(() => Math.random() - 0.5)
    .slice(0, 3)

  const handleNext = () => {
    const newAnswers = [...answers, currentAnswer]
    setAnswers(newAnswers)
    setCurrentAnswer('')

    if (currentQuestionIndex >= selectedQuestions.length - 1) {
      onComplete(newAnswers)
    } else {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
    }
  }

  const handleSkip = () => {
    if (currentQuestionIndex >= selectedQuestions.length - 1) {
      onComplete(answers)
    } else {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-indigo-950 to-slate-900 flex flex-col items-center justify-center p-6">
      <motion.div
        key={currentQuestionIndex}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="w-full max-w-md"
      >
        {/* Progress dots */}
        <div className="flex justify-center gap-2 mb-8">
          {selectedQuestions.map((_, idx) => (
            <div
              key={idx}
              className={`w-2 h-2 rounded-full transition-colors ${
                idx === currentQuestionIndex
                  ? 'bg-violet-400'
                  : idx < currentQuestionIndex
                  ? 'bg-violet-600'
                  : 'bg-slate-700'
              }`}
            />
          ))}
        </div>

        {/* Question Card */}
        <Card className="bg-slate-800/50 border-slate-700 backdrop-blur">
          <CardContent className="pt-8 pb-6 px-6">
            {/* Icon */}
            <div className="flex justify-center mb-6">
              <div className="w-12 h-12 rounded-full bg-violet-500/20 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-violet-400" />
              </div>
            </div>

            {/* Question */}
            <p className="text-xl text-white text-center mb-6 leading-relaxed">
              {selectedQuestions[currentQuestionIndex]}
            </p>

            {/* Answer Input */}
            <Input
              value={currentAnswer}
              onChange={(e) => setCurrentAnswer(e.target.value)}
              placeholder="写下你的想法（可选）"
              className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-500 focus:border-violet-500 mb-4"
            />

            {/* Buttons */}
            <div className="flex gap-3">
              <Button
                variant="ghost"
                onClick={handleSkip}
                className="flex-1 text-slate-400 hover:text-white"
              >
                <SkipForward className="w-4 h-4 mr-2" />
                跳过
              </Button>
              <Button
                onClick={handleNext}
                className="flex-1 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500"
              >
                {currentQuestionIndex >= selectedQuestions.length - 1 ? '完成' : '下一题'}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Skip all */}
        <div className="text-center mt-6">
          <Button
            variant="link"
            onClick={onSkip}
            className="text-slate-500 hover:text-slate-400"
          >
            跳过全部
          </Button>
        </div>
      </motion.div>
    </div>
  )
}
