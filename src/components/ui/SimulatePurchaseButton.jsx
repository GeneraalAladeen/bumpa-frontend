import { useState } from 'react'
import { simulatePurchase } from '../../api/loyalty'

export default function SimulatePurchaseButton({ onPurchaseComplete }) {
  const [loading, setLoading] = useState(false)
  const [amount, setAmount] = useState('1500')

  const handlePurchase = async () => {
    setLoading(true)
    try {
      await simulatePurchase(parseFloat(amount))
      await onPurchaseComplete?.()
    } catch (err) {
      console.error('Purchase failed:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex items-center gap-3">
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">NGN</span>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          min="0.01"
          step="0.01"
          className="pl-12 pr-4 py-2.5 border border-gray-300 rounded-lg w-40 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
        />
      </div>
      <button
        onClick={handlePurchase}
        disabled={loading || !amount}
        className="bg-indigo-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-indigo-700 transition disabled:opacity-50 disabled:cursor-not-allowed text-sm"
      >
        {loading ? 'Processing...' : 'Simulate Purchase'}
      </button>
    </div>
  )
}
