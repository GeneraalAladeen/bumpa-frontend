const achievementIcons = {
  'first-purchase': '1',
  '5-purchases': '5',
  '10-purchases': '10',
  '25-purchases': '25',
  '50-purchases': '50',
}

export default function AchievementCard({ achievement, isNew = false }) {
  const { name, slug, required_purchase_count, cashback_percentage, unlocked } = achievement

  return (
    <div
      className={`relative rounded-xl border-2 p-5 transition-all duration-500 ${
        unlocked
          ? 'border-indigo-400 bg-indigo-50 shadow-md'
          : 'border-gray-200 bg-gray-50 opacity-60'
      } ${isNew ? 'animate-bounce-in' : ''}`}
    >
      {unlocked && (
        <div className="absolute -top-2 -right-2 bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
          ✓
        </div>
      )}

      <div
        className={`w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold mb-3 ${
          unlocked
            ? 'bg-indigo-600 text-white'
            : 'bg-gray-300 text-gray-500'
        }`}
      >
        {achievementIcons[slug] || '?'}
      </div>

      <h3 className={`font-semibold text-sm ${unlocked ? 'text-gray-900' : 'text-gray-500'}`}>
        {name}
      </h3>

      <p className="text-xs text-gray-500 mt-1">
        {required_purchase_count} purchase{required_purchase_count > 1 ? 's' : ''}
      </p>

      <div className={`mt-2 text-xs font-medium ${unlocked ? 'text-indigo-600' : 'text-gray-400'}`}>
        {cashback_percentage}% cashback
      </div>
    </div>
  )
}
