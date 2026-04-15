import { useQuery } from '@tanstack/react-query'
import { getUserAchievements } from '../../api/loyalty'

const badgeColors = {
  beginner: 'bg-amber-100 text-amber-700 border-amber-300',
  intermediate: 'bg-sky-100 text-sky-700 border-sky-300',
  advanced: 'bg-purple-100 text-purple-700 border-purple-300',
  master: 'bg-rose-100 text-rose-700 border-rose-300',
}

export default function UserDetailModal({ user, onClose }) {
  const { data, isLoading } = useQuery({
    queryKey: ['admin-user-detail', user.user_id],
    queryFn: async () => {
      const res = await getUserAchievements(user.user_id)
      return res.data.data
    },
  })

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40" onClick={onClose}>
      <div
        className="bg-white rounded-2xl shadow-2xl max-w-lg w-full mx-4 max-h-[80vh] overflow-y-auto animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-900">{user.name}</h2>
            <p className="text-sm text-gray-500">{user.email}</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
          >
            &times;
          </button>
        </div>

        <div className="p-6 space-y-6">
          {isLoading ? (
            <div className="flex justify-center py-8">
              <div className="animate-spin w-6 h-6 border-3 border-indigo-600 border-t-transparent rounded-full" />
            </div>
          ) : data ? (
            <>
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-2xl font-bold text-gray-900">{data.total_purchases}</p>
                  <p className="text-xs text-gray-500">Purchases</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-2xl font-bold text-gray-900">{data.unlocked_achievements.length}</p>
                  <p className="text-xs text-gray-500">Achievements</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-2xl font-bold text-indigo-600">{data.cashback.current_percentage}%</p>
                  <p className="text-xs text-gray-500">Cashback</p>
                </div>
              </div>

              {data.current_badge && (
                <div>
                  <h3 className="text-sm font-semibold text-gray-700 mb-2">Current Badge</h3>
                  <span className={`px-3 py-1.5 rounded-full text-sm font-medium border ${badgeColors[data.current_badge.slug] || 'bg-gray-100 text-gray-600'}`}>
                    {data.current_badge.name}
                  </span>
                </div>
              )}

              <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-2">Achievements</h3>
                <div className="space-y-2">
                  {data.all_achievements.map((a) => (
                    <div
                      key={a.id}
                      className={`flex items-center justify-between p-3 rounded-lg text-sm ${
                        a.unlocked ? 'bg-indigo-50 border border-indigo-200' : 'bg-gray-50 border border-gray-200 opacity-50'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs ${
                          a.unlocked ? 'bg-green-500 text-white' : 'bg-gray-300 text-gray-500'
                        }`}>
                          {a.unlocked ? '✓' : '·'}
                        </span>
                        <span className={a.unlocked ? 'text-gray-900 font-medium' : 'text-gray-500'}>
                          {a.name}
                        </span>
                      </div>
                      <span className={`text-xs ${a.unlocked ? 'text-indigo-600' : 'text-gray-400'}`}>
                        {a.cashback_percentage}% cashback
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : null}
        </div>
      </div>
    </div>
  )
}
