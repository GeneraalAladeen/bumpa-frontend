const badgeColors = {
  beginner: { bg: 'bg-amber-100', text: 'text-amber-700', border: 'border-amber-300', icon: 'bg-amber-500' },
  intermediate: { bg: 'bg-sky-100', text: 'text-sky-700', border: 'border-sky-300', icon: 'bg-sky-500' },
  advanced: { bg: 'bg-purple-100', text: 'text-purple-700', border: 'border-purple-300', icon: 'bg-purple-500' },
  master: { bg: 'bg-rose-100', text: 'text-rose-700', border: 'border-rose-300', icon: 'bg-rose-500' },
}

const badgeIcons = {
  beginner: 'B',
  intermediate: 'I',
  advanced: 'A',
  master: 'M',
}

export default function BadgeDisplay({ badge, isNew = false }) {
  if (!badge) {
    return (
      <div className="flex items-center gap-4 p-6 rounded-xl border-2 border-dashed border-gray-300 bg-gray-50">
        <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center text-gray-400 text-2xl font-bold">
          ?
        </div>
        <div>
          <p className="text-sm text-gray-400 font-medium">No badge yet</p>
          <p className="text-xs text-gray-400">Make your first purchase to start!</p>
        </div>
      </div>
    )
  }

  const colors = badgeColors[badge.slug] || badgeColors.beginner

  return (
    <div className={`flex items-center gap-4 p-6 rounded-xl border-2 ${colors.border} ${colors.bg} ${isNew ? 'animate-scale-in' : ''}`}>
      <div className={`w-16 h-16 rounded-full ${colors.icon} text-white flex items-center justify-center text-2xl font-bold shadow-lg`}>
        {badgeIcons[badge.slug] || '?'}
      </div>
      <div>
        <p className={`text-lg font-bold ${colors.text}`}>{badge.name}</p>
        <p className="text-xs text-gray-500">Current Badge</p>
      </div>
    </div>
  )
}
