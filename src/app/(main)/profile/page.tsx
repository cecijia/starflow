'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  User,
  LogOut,
  Settings,
  TrendingUp,
  Calendar,
  Target,
  Award,
  Flame,
  Moon,
  Bath
} from 'lucide-react'
import type { Profile, DailyRecord } from '@/types/database'

export default function ProfilePage() {
  const router = useRouter()
  const supabase = createClient()
  const [profile, setProfile] = useState<Profile | null>(null)
  const [stats, setStats] = useState({
    showerSuccessRate: 0,
    currentStreak: 0,
    totalDays: 0,
    recentRecords: [] as DailyRecord[],
  })

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      router.push('/login')
      return
    }

    // Load profile
    const { data: profileData } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single()

    if (profileData) {
      setProfile(profileData as Profile)
    }

    // Load recent records (last 30 days)
    const thirtyDaysAgo = new Date()
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)

    const { data: records } = await supabase
      .from('daily_records')
      .select('*')
      .eq('user_id', user.id)
      .gte('date', thirtyDaysAgo.toISOString().split('T')[0])
      .order('date', { ascending: false })

    // Type assertion for Supabase response
    const typedRecords = (records || []) as DailyRecord[]

    if (typedRecords.length > 0) {
      const successRecords = typedRecords.filter(r => r.shower_success)
      const successRate = Math.round((successRecords.length / typedRecords.length) * 100)

      // Calculate streak
      let streak = 0
      const sortedRecords = [...typedRecords].sort((a, b) =>
        new Date(b.date).getTime() - new Date(a.date).getTime()
      )

      for (const record of sortedRecords) {
        if (record.shower_success) {
          streak++
        } else {
          break
        }
      }

      setStats({
        showerSuccessRate: successRate,
        currentStreak: streak,
        totalDays: typedRecords.length,
        recentRecords: typedRecords.slice(0, 7),
      })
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
          <User className="w-6 h-6 text-violet-400" />
          <h1 className="text-xl font-bold text-white">个人中心</h1>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleLogout}
          className="text-slate-400 hover:text-white"
        >
          <LogOut className="w-4 h-4 mr-2" />
          退出
        </Button>
      </header>

      {/* Profile Card */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardContent className="pt-6">
          <div className="flex items-center gap-4">
            <Avatar className="w-16 h-16 bg-gradient-to-br from-violet-500 to-purple-600">
              <AvatarFallback className="text-white text-xl">
                {profile?.name?.[0] || 'U'}
              </AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-xl font-bold text-white">{profile?.name || '用户'}</h2>
              <p className="text-slate-400 text-sm">
                目标睡眠时间：{profile?.target_sleep_time || '23:30'}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="pt-4">
            <div className="flex items-center gap-2 text-green-400 mb-2">
              <Target className="w-5 h-5" />
              <span className="text-2xl font-bold">{stats.showerSuccessRate}%</span>
            </div>
            <p className="text-slate-400 text-sm">挑战成功率 (30天)</p>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="pt-4">
            <div className="flex items-center gap-2 text-orange-400 mb-2">
              <Flame className="w-5 h-5" />
              <span className="text-2xl font-bold">{stats.currentStreak}</span>
            </div>
            <p className="text-slate-400 text-sm">连续成功天数</p>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="pt-4">
            <div className="flex items-center gap-2 text-blue-400 mb-2">
              <Calendar className="w-5 h-5" />
              <span className="text-2xl font-bold">{stats.totalDays}</span>
            </div>
            <p className="text-slate-400 text-sm">累计记录天数</p>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="pt-4">
            <div className="flex items-center gap-2 text-violet-400 mb-2">
              <Award className="w-5 h-5" />
              <span className="text-2xl font-bold">{stats.showerSuccessRate >= 80 ? '🏆' : stats.showerSuccessRate >= 50 ? '⭐' : '🌱'}</span>
            </div>
            <p className="text-slate-400 text-sm">当前成就</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <div className="flex items-center gap-2 text-slate-300">
            <TrendingUp className="w-5 h-5" />
            <CardTitle className="text-lg">最近7天</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {stats.recentRecords.map((record) => (
              <div
                key={record.id}
                className="flex items-center justify-between py-2 border-b border-slate-700/50 last:border-0"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    record.shower_success
                      ? 'bg-green-500/20 text-green-400'
                      : 'bg-slate-700 text-slate-500'
                  }`}>
                    {record.shower_success ? '✓' : '−'}
                  </div>
                  <div>
                    <p className="text-white text-sm">
                      {new Date(record.date).toLocaleDateString('zh-CN', {
                        weekday: 'short',
                        month: 'short',
                        day: 'numeric'
                      })}
                    </p>
                    {record.home_arrival_time && (
                      <p className="text-slate-500 text-xs">
                        到家 {new Date(record.home_arrival_time).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {record.shower_success && <span className="text-yellow-400">⭐</span>}
                  {record.meditation_completed && <span className="text-blue-400">🌙</span>}
                </div>
              </div>
            ))}

            {stats.recentRecords.length === 0 && (
              <p className="text-slate-500 text-center py-4">暂无记录</p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Settings Link */}
      <Card className="bg-slate-800/30 border-slate-700/50">
        <CardContent className="py-4">
          <Button
            variant="ghost"
            className="w-full justify-start text-slate-400 hover:text-white"
            onClick={() => {/* TODO: Settings page */}}
          >
            <Settings className="w-5 h-5 mr-3" />
            设置
          </Button>
        </CardContent>
      </Card>

      {/* Tips */}
      <Card className="bg-violet-500/10 border-violet-500/20">
        <CardContent className="py-4">
          <p className="text-violet-300 text-sm text-center">
            💪 坚持就是胜利！每天进步一点点，你已经在改变自己了。
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
