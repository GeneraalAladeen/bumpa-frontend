import { useState, useRef } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useAuth } from '../context/AuthContext'
import { getUserAchievements } from '../api/loyalty'
import AchievementCard from '../components/achievements/AchievementCard'
import AchievementUnlockAnimation from '../components/achievements/AchievementUnlockAnimation'
import BadgeDisplay from '../components/badges/BadgeDisplay'
import BadgeProgressBar from '../components/badges/BadgeProgressBar'
import CashbackSummary from '../components/cashback/CashbackSummary'
import CashbackTransactionList from '../components/cashback/CashbackTransactionList'
import SimulatePurchaseButton from '../components/ui/SimulatePurchaseButton'

export default function DashboardPage() {
  const { user, logout } = useAuth()
  const queryClient = useQueryClient()
  const [newAchievements, setNewAchievements] = useState([])
  const [showAnimation, setShowAnimation] = useState(null)
  const dataRef = useRef(null)

  const { data, isLoading, error } = useQuery({
    queryKey: ['loyalty', user?.id],
    queryFn: async () => {
      const res = await getUserAchievements(user.id)
      const result = res.data.data
      dataRef.current = result
      return result
    },
    enabled: !!user?.id,
  })

  const handlePurchaseComplete = async () => {
    const previousIds = dataRef.current
      ? dataRef.current.unlocked_achievements.map((a) => a.id)
      : []
    const previousPurchases = dataRef.current?.total_purchases ?? 0

    // Initial fetch to get updated purchase count
    await new Promise((resolve) => setTimeout(resolve, 1000))
    const initialRes = await getUserAchievements(user.id)
    const initialData = initialRes.data.data
    dataRef.current = initialData
    queryClient.setQueryData(['loyalty', user?.id], initialData)

    // Check if a threshold was likely crossed
    const thresholds = initialData.all_achievements
      .filter((a) => !previousIds.includes(a.id))
      .map((a) => a.required_purchase_count)
    const newCount = initialData.total_purchases
    const mayCrossThreshold = thresholds.some((t) => previousPurchases < t && newCount >= t)

    if (!mayCrossThreshold) return

    // Poll for the queue to process achievement unlocks
    const maxAttempts = 10
    const pollInterval = 2000

    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      await new Promise((resolve) => setTimeout(resolve, pollInterval))

      const res = await getUserAchievements(user.id)
      const freshData = res.data.data
      dataRef.current = freshData
      queryClient.setQueryData(['loyalty', user?.id], freshData)

      const newlyUnlocked = freshData.all_achievements.filter(
        (a) => a.unlocked && !previousIds.includes(a.id)
      )

      if (newlyUnlocked.length > 0) {
        setNewAchievements(newlyUnlocked.map((a) => a.id))
        setShowAnimation(newlyUnlocked[0])
        return
      }
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-red-500">Failed to load loyalty data.</p>
      </div>
    )
  }

  if (!data) return null

  const unlockedCount = data.unlocked_achievements.length

  return (
    <div className="min-h-screen bg-gray-50">
      {showAnimation && (
        <AchievementUnlockAnimation
          achievement={showAnimation}
          onClose={() => setShowAnimation(null)}
        />
      )}

      <header className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Bumpa Loyalty</h1>
            <p className="text-sm text-gray-500">Welcome back, {data.name}</p>
          </div>
          <div className="flex items-center gap-4">
            <SimulatePurchaseButton onPurchaseComplete={handlePurchaseComplete} />
            <button
              onClick={logout}
              className="text-sm text-gray-500 hover:text-gray-700 transition"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8 space-y-8">
        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
            <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">Total Purchases</p>
            <p className="text-3xl font-bold text-gray-900 mt-1">{data.total_purchases}</p>
          </div>
          <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
            <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">Achievements</p>
            <p className="text-3xl font-bold text-gray-900 mt-1">
              {unlockedCount} / {data.all_achievements.length}
            </p>
          </div>
          <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
            <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">
              {data.next_achievement ? 'Next Achievement' : 'All Done!'}
            </p>
            <p className="text-lg font-bold text-gray-900 mt-1">
              {data.next_achievement
                ? `${data.next_achievement.name} (${data.next_achievement.purchases_remaining} more)`
                : 'All achievements unlocked!'}
            </p>
          </div>
        </div>

        {/* Badge & Progress */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Current Badge</h2>
            <BadgeDisplay badge={data.current_badge} />
          </div>
          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Badge Progress</h2>
            <BadgeProgressBar
              nextBadge={data.next_badge}
              unlockedAchievementCount={unlockedCount}
              totalAchievements={data.all_achievements.length}
            />
          </div>
        </div>

        {/* Cashback */}
        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Cashback</h2>
          <CashbackSummary cashback={data.cashback} />
        </div>

        {/* Achievements Grid */}
        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Achievements</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {data.all_achievements.map((achievement) => (
              <AchievementCard
                key={achievement.id}
                achievement={achievement}
                isNew={newAchievements.includes(achievement.id)}
              />
            ))}
          </div>
        </div>

        {/* Cashback Transactions */}
        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Cashback Transactions</h2>
          <CashbackTransactionList transactions={data.cashback.recent_transactions} />
        </div>
      </main>
    </div>
  )
}
