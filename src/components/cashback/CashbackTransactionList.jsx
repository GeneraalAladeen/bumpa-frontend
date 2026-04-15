const statusColors = {
  success: 'bg-green-100 text-green-700',
  pending: 'bg-yellow-100 text-yellow-700',
  failed: 'bg-red-100 text-red-700',
}

export default function CashbackTransactionList({ transactions }) {
  if (!transactions || transactions.length === 0) {
    return (
      <div className="text-center py-8 text-gray-400 text-sm">
        No cashback transactions yet. Make a purchase to start earning!
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="text-left py-2 px-3 text-gray-500 font-medium">Order</th>
            <th className="text-left py-2 px-3 text-gray-500 font-medium">Amount</th>
            <th className="text-left py-2 px-3 text-gray-500 font-medium">Status</th>
            <th className="text-left py-2 px-3 text-gray-500 font-medium">Date</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((tx) => (
            <tr key={tx.id} className="border-b border-gray-100 hover:bg-gray-50">
              <td className="py-2 px-3 font-mono text-xs">{tx.order_reference}</td>
              <td className="py-2 px-3">
                {Number(tx.amount).toLocaleString('en-NG', { style: 'currency', currency: 'NGN' })}
              </td>
              <td className="py-2 px-3">
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[tx.status] || ''}`}>
                  {tx.status}
                </span>
              </td>
              <td className="py-2 px-3 text-gray-500 text-xs">
                {new Date(tx.created_at).toLocaleDateString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
