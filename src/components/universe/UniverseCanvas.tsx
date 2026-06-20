'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import type { CelestialObject } from '@/lib/hooks/useUniverse'

interface UniverseCanvasProps {
  objects: CelestialObject[]
}

export function UniverseCanvas({ objects }: UniverseCanvasProps) {
  const canvasRef = useRef<HTMLDivElement>(null)
  const [selectedObject, setSelectedObject] = useState<CelestialObject | null>(null)

  // Generate background stars
  const backgroundStars = Array.from({ length: 100 }, (_, i) => ({
    id: `bg-${i}`,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2 + 1,
    opacity: Math.random() * 0.5 + 0.2,
    delay: Math.random() * 3,
  }))

  const getObjectEmoji = (type: CelestialObject['type']) => {
    switch (type) {
      case 'small_star':
        return '⭐'
      case 'large_star':
        return '🌟'
      case 'planet':
        return '🪐'
      case 'sun':
        return '☀️'
    }
  }

  const getObjectLabel = (type: CelestialObject['type']) => {
    switch (type) {
      case 'small_star':
        return '小星星'
      case 'large_star':
        return '大星星'
      case 'planet':
        return '行星'
      case 'sun':
        return '太阳'
    }
  }

  return (
    <div
      ref={canvasRef}
      className="relative w-full h-[500px] rounded-2xl overflow-hidden bg-gradient-to-b from-slate-900 via-indigo-950 to-slate-900"
    >
      {/* Background stars */}
      {backgroundStars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute w-1 h-1 bg-white rounded-full"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
          }}
          animate={{
            opacity: [star.opacity, star.opacity * 0.5, star.opacity],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 3,
            delay: star.delay,
            repeat: Infinity,
          }}
        />
      ))}

      {/* Celestial objects */}
      {objects.map((obj, index) => (
        <motion.button
          key={obj.id}
          className="absolute flex items-center justify-center cursor-pointer hover:scale-125 transition-transform"
          style={{
            left: `${obj.x}%`,
            top: `${obj.y}%`,
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            delay: index * 0.05,
            type: 'spring',
            stiffness: 200,
            damping: 15,
          }}
          onClick={() => setSelectedObject(obj)}
        >
          <span className="text-2xl" style={{ fontSize: obj.size }}>
            {getObjectEmoji(obj.type)}
          </span>
        </motion.button>
      ))}

      {/* Empty state */}
      {objects.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-slate-500">
            <p className="text-4xl mb-2">✨</p>
            <p>完成挑战，点亮你的宇宙</p>
          </div>
        </div>
      )}

      {/* Selected object popup */}
      {selectedObject && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute bottom-4 left-4 right-4 bg-slate-800/90 backdrop-blur rounded-xl p-4 border border-slate-700"
        >
          <div className="flex items-center gap-3">
            <span className="text-3xl">{getObjectEmoji(selectedObject.type)}</span>
            <div>
              <p className="text-white font-medium">{getObjectLabel(selectedObject.type)}</p>
              <p className="text-slate-400 text-sm">
                获得于 {new Date(selectedObject.earned_date).toLocaleDateString('zh-CN')}
              </p>
            </div>
          </div>
          <button
            onClick={() => setSelectedObject(null)}
            className="absolute top-2 right-2 text-slate-500 hover:text-white"
          >
            ✕
          </button>
        </motion.div>
      )}
    </div>
  )
}
