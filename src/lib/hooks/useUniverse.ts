'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { UniverseAssets } from '@/types/database'

export interface CelestialObject {
  id: string
  type: 'small_star' | 'large_star' | 'planet' | 'sun'
  x: number
  y: number
  size: number
  earned_date: string
}

export function useUniverse() {
  const [assets, setAssets] = useState<UniverseAssets | null>(null)
  const [celestialObjects, setCelestialObjects] = useState<CelestialObject[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    loadAssets()
  }, [])

  const loadAssets = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      setLoading(false)
      return
    }

    const { data, error } = await supabase
      .from('universe_assets')
      .select('*')
      .eq('user_id', user.id)
      .single()

    if (data && !error) {
      setAssets(data)
      generateCelestialObjects(data)
    }
    setLoading(false)
  }

  const generateCelestialObjects = (assets: UniverseAssets) => {
    const objects: CelestialObject[] = []
    let id = 0

    // Generate small stars (remaining after conversion)
    const smallStars = assets.small_star_count % 7
    for (let i = 0; i < smallStars; i++) {
      objects.push(createCelestialObject(id++, 'small_star'))
    }

    // Generate large stars
    const largeStars = assets.large_star_count % 21
    for (let i = 0; i < largeStars; i++) {
      objects.push(createCelestialObject(id++, 'large_star'))
    }

    // Generate planets
    const planets = assets.planet_count % 21
    for (let i = 0; i < planets; i++) {
      objects.push(createCelestialObject(id++, 'planet'))
    }

    // Generate suns
    for (let i = 0; i < assets.sun_count; i++) {
      objects.push(createCelestialObject(id++, 'sun'))
    }

    setCelestialObjects(objects)
  }

  const createCelestialObject = (id: number, type: CelestialObject['type']): CelestialObject => {
    const sizes = {
      small_star: { min: 4, max: 8 },
      large_star: { min: 12, max: 18 },
      planet: { min: 24, max: 36 },
      sun: { min: 48, max: 64 },
    }

    const { min, max } = sizes[type]
    const size = Math.random() * (max - min) + min

    return {
      id: `obj-${id}`,
      type,
      x: Math.random() * 80 + 10, // 10% - 90% of container
      y: Math.random() * 80 + 10,
      size,
      earned_date: new Date().toISOString(),
    }
  }

  const getNextMilestone = () => {
    if (!assets) return null

    const totalSmallStars = assets.total_stars_earned

    if (totalSmallStars < 21) {
      return {
        current: totalSmallStars,
        target: 21,
        reward: '选择一个小奖励',
        progress: (totalSmallStars / 21) * 100,
      }
    } else if (totalSmallStars < 42) {
      return {
        current: totalSmallStars,
        target: 42,
        reward: '选择一个中等奖励',
        progress: (totalSmallStars / 42) * 100,
      }
    } else if (totalSmallStars < 90) {
      return {
        current: totalSmallStars,
        target: 90,
        reward: '选择一个大奖励',
        progress: (totalSmallStars / 90) * 100,
      }
    }

    return {
      current: totalSmallStars,
      target: totalSmallStars,
      reward: '宇宙大师！',
      progress: 100,
    }
  }

  return {
    assets,
    celestialObjects,
    loading,
    getNextMilestone,
    refresh: loadAssets,
  }
}
