'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { useUniverse } from '@/lib/hooks/useUniverse'
import { UniverseCanvas } from '@/components/universe/UniverseCanvas'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Sparkles, Star, Target, Trophy } from 'lucide-react'

export default function UniversePage() {
  const router = useRouter()
  const supabase = createClient()
  const { assets, celestialObjects, loading, getNextMilestone } = useUniverse()

  useEffect(() => {
    checkUser()
  }, [])

  const checkUser = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      router.push('/login')
    }
  }

  const milestone = getNextMilestone()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-slate-400">加载中...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen p-4 space-y-6">
      {/* Header */}
      <header className="flex items-center gap-2 py-4">
        <Sparkles className="w-6 h-6 text-violet-400" />
        <h1 className="text-xl font-bold text-white">我的宇宙</h1>
      </header>

      {/* Universe Canvas */}
      <UniverseCanvas objects={celestialObjects} />

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="pt-4">
            <div className="flex items-center gap-2 text-yellow-400 mb-2">
              <Star className="w-5 h-5 fill-current" />
              <span className="text-2xl font-bold">{assets?.total_stars_earned || 0}</span>
            </div>
            <p className="text-slate-400 text-sm">累计星星</p>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="pt-4">
            <div className="flex items-center gap-2 text-violet-400 mb-2">
              <Trophy className="w-5 h-5" />
              <span className="text-2xl font-bold">{assets?.sun_count || 0}</span>
            </div>
            <p className="text-slate-400 text-sm">太阳数量</p>
          </CardContent>
        </Card>
      </div>

      {/* Milestone Progress */}
      {milestone && (
        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader>
            <div className="flex items-center gap-2 text-blue-400">
              <Target className="w-5 h-5" />
              <CardTitle className="text-lg">下一个里程碑</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">{milestone.current} / {milestone.target} ⭐</span>
              <span className="text-violet-400">{milestone.reward}</span>
            </div>
            <Progress value={milestone.progress} className="h-2" />
          </CardContent>
        </Card>
      )}

      {/* Growth Guide */}
      <Card className="bg-slate-800/30 border-slate-700/50">
        <CardHeader>
          <CardTitle className="text-base text-slate-300">成长规则</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-slate-400">
          <p>⭐ 1天成功 = 1颗小星星</p>
          <p>🌟 7颗小星星 → 1颗大星星</p>
          <p>🪐 21颗大星星 → 1颗行星</p>
          <p>☀️ 21颗行星 → 1颗太阳</p>
        </CardContent>
      </Card>
    </div>
  )
}
