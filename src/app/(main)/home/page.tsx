'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { ChallengeCard } from '@/components/home/ChallengeCard'
import { useChallenge } from '@/lib/hooks/useChallenge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Sparkles, Moon, LogOut } from 'lucide-react'

export default function HomePage() {
  const router = useRouter()
  const supabase = createClient()
  const { status, timeUsed, handleAction } = useChallenge()

  useEffect(() => {
    checkUser()
  }, [])

  const checkUser = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      router.push('/login')
    }
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/login')
    router.refresh()
  }

  return (
    <div className="min-h-screen p-4 space-y-6">
      {/* Header */}
      <header className="flex items-center justify-between py-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-violet-400" />
          <h1 className="text-xl font-bold text-white">StarFlow</h1>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleLogout}
          className="text-slate-400 hover:text-white"
        >
          <LogOut className="w-4 h-4" />
        </Button>
      </header>

      {/* Welcome Section */}
      <div className="text-center py-4">
        <p className="text-slate-400">今天是</p>
        <p className="text-2xl font-bold text-white">
          {new Date().toLocaleDateString('zh-CN', {
            weekday: 'long',
            month: 'long',
            day: 'numeric'
          })}
        </p>
      </div>

      {/* Challenge Card */}
      <ChallengeCard
        status={status}
        onAction={handleAction}
        resultTime={timeUsed || undefined}
      />

      {/* Sleep Mode Entry */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <div className="flex items-center gap-2 text-blue-400">
            <Moon className="w-5 h-5" />
            <CardTitle className="text-lg">睡眠模式</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-slate-400 text-sm mb-4">
            睡前冥想和反思，帮助你更好地入睡
          </p>
          <Button
            onClick={() => router.push('/home/sleep')}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500"
          >
            开始睡眠准备
          </Button>
        </CardContent>
      </Card>

      {/* Tips Section */}
      <Card className="bg-slate-800/30 border-slate-700/50">
        <CardContent className="py-4">
          <p className="text-slate-500 text-sm text-center">
            💡 小提示：到家后尽快洗澡，可以帮助你切换到放松模式，避免拖延
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
