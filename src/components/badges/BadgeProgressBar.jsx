export default function BadgeProgressBar({ nextBadge, unlockedAchievementCount, totalAchievements }) {
  if (!nextBadge) {
    return (
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-5 border border-indigo-200">
        <p className="text-sm font-semibold text-indigo-700">All badges unlocked!</p>
        <div className="w-full bg-indigo-200 rounded-full h-2.5 mt-2">
          <div className="bg-indigo-600 h-2.5 rounded-full w-full" />
        </div>
      </div>
    )
  }

  const required = nextBadge.achievements_remaining + unlockedAchievementCount
  const progress = (unlockedAchievementCount / required) * 100

  return (
    <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-5 border border-indigo-200">
      <div className="flex justify-between items-center mb-2">
        <p className="text-sm font-semibold text-gray-700">
          Next Badge: <span className="text-indigo-600">{nextBadge.name}</span>
        </p>
        <p className="text-xs text-gray-500">
          {unlockedAchievementCount}/{required} achievements
        </p>
      </div>
      <div className="w-full bg-indigo-200 rounded-full h-2.5">
        <div
          className="bg-indigo-600 h-2.5 rounded-full transition-all duration-700"
          style={{ width: `${Math.min(progress, 100)}%` }}
        />
      </div>
      <p className="text-xs text-gray-500 mt-1">
        {nextBadge.achievements_remaining} more achievement{nextBadge.achievements_remaining > 1 ? 's' : ''} needed
      </p>
    </div>
  )
}
