export default function CashbackSummary({ cashback }) {
  const { current_percentage, total_earned } = cashback

  return (
    <div className="grid grid-cols-2 gap-4">
      <div className="bg-green-50 rounded-xl p-5 border border-green-200">
        <p className="text-xs text-green-600 font-medium uppercase tracking-wide">Current Rate</p>
        <p className="text-3xl font-bold text-green-700 mt-1">{current_percentage}%</p>
        <p className="text-xs text-green-500 mt-1">cashback on purchases</p>
      </div>
      <div className="bg-emerald-50 rounded-xl p-5 border border-emerald-200">
        <p className="text-xs text-emerald-600 font-medium uppercase tracking-wide">Total Earned</p>
        <p className="text-3xl font-bold text-emerald-700 mt-1">
          {Number(total_earned).toLocaleString('en-NG', { style: 'currency', currency: 'NGN' })}
        </p>
        <p className="text-xs text-emerald-500 mt-1">lifetime cashback</p>
      </div>
    </div>
  )
}
