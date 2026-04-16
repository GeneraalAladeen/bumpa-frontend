export default function AchievementUnlockAnimation({ achievement, onClose }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 animate-fade-in"
      onClick={onClose}
    >
      <div className="relative" onClick={(e) => e.stopPropagation()}>
        <div className="relative z-10 bg-white rounded-2xl shadow-2xl p-8 text-center animate-scale-in max-w-sm mx-4">
          <button
            onClick={onClose}
            className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 text-xl leading-none"
          >
            &times;
          </button>
          <div className="w-20 h-20 bg-indigo-600 text-white rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-4">
            {achievement.required_purchase_count}
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Achievement Unlocked!</h2>
          <p className="text-lg text-indigo-600 font-semibold">{achievement.name}</p>
          <p className="text-sm text-gray-500 mt-2">
            You now earn {achievement.cashback_percentage}% cashback!
          </p>
        </div>
      </div>
    </div>
  )
}
