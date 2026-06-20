'use client'

import { useState, useCallback, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { DailyRecord } from '@/types/database'

type ChallengeStatus = 'idle' | 'off_work' | 'arrived' | 'showering' | 'completed' | 'failed'

interface ChallengeState {
  status: ChallengeStatus
  offWorkTime: Date | null
  homeArrivalTime: Date | null
  showerTime: Date | null
  timeUsed: number | null // seconds
  todayRecord: DailyRecord | null
}

export function useChallenge() {
  const [state, setState] = useState<ChallengeState>({
    status: 'idle',
    offWorkTime: null,
    homeArrivalTime: null,
    showerTime: null,
    timeUsed: null,
    todayRecord: null,
  })

  const supabase = createClient()

  // Load today's record on mount
  useEffect(() => {
    loadTodayRecord()
  }, [])

  const loadTodayRecord = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const today = new Date().toISOString().split('T')[0]

    const { data, error } = await supabase
      .from('daily_records')
      .select('*')
      .eq('user_id', user.id)
      .eq('date', today)
      .single()

    if (data && !error) {
      // Type assertion for Supabase response
      const record = data as DailyRecord

      const newState: ChallengeState = {
        status: 'idle',
        offWorkTime: record.off_work_time ? new Date(record.off_work_time) : null,
        homeArrivalTime: record.home_arrival_time ? new Date(record.home_arrival_time) : null,
        showerTime: record.shower_time ? new Date(record.shower_time) : null,
        timeUsed: null,
        todayRecord: record,
      }

      // Determine status based on existing data
      if (record.shower_time) {
        newState.status = record.shower_success ? 'completed' : 'failed'
        if (record.home_arrival_time && record.shower_time) {
          const arrival = new Date(record.home_arrival_time)
          const shower = new Date(record.shower_time)
          newState.timeUsed = Math.floor((shower.getTime() - arrival.getTime()) / 1000)
        }
      } else if (record.home_arrival_time) {
        newState.status = 'arrived'
      } else if (record.off_work_time) {
        newState.status = 'off_work'
      }

      setState(newState)
    }
  }

  const recordOffWork = useCallback(async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const now = new Date()
    const today = now.toISOString().split('T')[0]

    // Upsert daily record
    const { error } = await supabase
      .from('daily_records')
      .upsert({
        user_id: user.id,
        date: today,
        off_work_time: now.toISOString(),
      }, {
        onConflict: 'user_id,date'
      })

    if (!error) {
      setState(prev => ({
        ...prev,
        status: 'off_work',
        offWorkTime: now,
      }))
    }
  }, [supabase])

  const recordArrival = useCallback(async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const now = new Date()
    const today = now.toISOString().split('T')[0]

    const { error } = await supabase
      .from('daily_records')
      .upsert({
        user_id: user.id,
        date: today,
        home_arrival_time: now.toISOString(),
      }, {
        onConflict: 'user_id,date'
      })

    if (!error) {
      setState(prev => ({
        ...prev,
        status: 'arrived',
        homeArrivalTime: now,
      }))
    }
  }, [supabase])

  const recordShowerComplete = useCallback(async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const now = new Date()
    const today = now.toISOString().split('T')[0]

    if (!state.homeArrivalTime) return

    const timeUsed = Math.floor((now.getTime() - state.homeArrivalTime.getTime()) / 1000)
    const success = timeUsed <= 1800 // 30 minutes

    // Update daily record
    const { error } = await supabase
      .from('daily_records')
      .upsert({
        user_id: user.id,
        date: today,
        shower_time: now.toISOString(),
        shower_success: success,
      }, {
        onConflict: 'user_id,date'
      })

    if (!error && success) {
      // Award a star
      await awardStar()
    }

    setState(prev => ({
      ...prev,
      status: success ? 'completed' : 'failed',
      showerTime: now,
      timeUsed,
    }))
  }, [supabase, state.homeArrivalTime])

  const awardStar = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    // Get current assets
    const { data: assets } = await supabase
      .from('universe_assets')
      .select('*')
      .eq('user_id', user.id)
      .single()

    if (assets) {
      // Update with new star
      await supabase
        .from('universe_assets')
        .update({
          small_star_count: assets.small_star_count + 1,
          total_stars_earned: assets.total_stars_earned + 1,
        })
        .eq('user_id', user.id)
    } else {
      // Create new assets record
      await supabase
        .from('universe_assets')
        .insert({
          user_id: user.id,
          small_star_count: 1,
          total_stars_earned: 1,
        })
    }
  }

  const handleAction = useCallback((action: string) => {
    switch (action) {
      case 'off_work':
        recordOffWork()
        break
      case 'arrived':
        recordArrival()
        break
      case 'shower_complete':
        recordShowerComplete()
        break
      case 'timeout':
        setState(prev => ({ ...prev, status: 'failed' }))
        break
    }
  }, [recordOffWork, recordArrival, recordShowerComplete])

  return {
    ...state,
    handleAction,
    refresh: loadTodayRecord,
  }
}
