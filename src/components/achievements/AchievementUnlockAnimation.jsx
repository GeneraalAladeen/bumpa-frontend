import { useEffect, useState } from 'react'

function Particle({ index }) {
  const colors = ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#3b82f6']
  const color = colors[index % colors.length]
  const angle = (index * 360) / 20
  const distance = 60 + Math.random() * 80
  const x = Math.cos((angle * Math.PI) / 180) * distance
  const y = Math.sin((angle * Math.PI) / 180) * distance
  const size = 4 + Math.random() * 6
  const delay = Math.random() * 0.3

  return (
    <div
      className="absolute rounded-full animate-confetti-particle"
      style={{
        width: size,
        height: size,
        backgroundColor: color,
        left: '50%',
        top: '50%',
        '--tx': `${x}px`,
        '--ty': `${y}px`,
        animationDelay: `${delay}s`,
      }}
    />
  )
}

export default function AchievementUnlockAnimation({ achievement, onClose }) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false)
      onClose?.()
    }, 3000)
    return () => clearTimeout(timer)
  }, [onClose])

  if (!visible) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 animate-fade-in">
      <div className="relative">
        <div className="relative z-10 bg-white rounded-2xl shadow-2xl p-8 text-center animate-scale-in max-w-sm mx-4">
          <div className="w-20 h-20 bg-indigo-600 text-white rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-4">
            {achievement.required_purchase_count}
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Achievement Unlocked!</h2>
          <p className="text-lg text-indigo-600 font-semibold">{achievement.name}</p>
          <p className="text-sm text-gray-500 mt-2">
            You now earn {achievement.cashback_percentage}% cashback!
          </p>
        </div>

        {Array.from({ length: 20 }).map((_, i) => (
          <Particle key={i} index={i} />
        ))}
      </div>
    </div>
  )
}
