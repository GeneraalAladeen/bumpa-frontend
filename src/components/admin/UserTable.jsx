const badgeColors = {
  Beginner: 'bg-amber-100 text-amber-700',
  Intermediate: 'bg-sky-100 text-sky-700',
  Advanced: 'bg-purple-100 text-purple-700',
  Master: 'bg-rose-100 text-rose-700',
}

export default function UserTable({ users, sortField, sortDirection, onSort, onRowClick }) {
  const SortHeader = ({ field, children }) => {
    const isActive = sortField === field
    return (
      <th
        className="text-left py-3 px-4 text-gray-500 font-medium cursor-pointer hover:text-gray-700 select-none"
        onClick={() => onSort(field)}
      >
        <span className="flex items-center gap-1">
          {children}
          {isActive && (
            <span className="text-indigo-600">{sortDirection === 'asc' ? '↑' : '↓'}</span>
          )}
        </span>
      </th>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-200">
            <SortHeader field="name">Name</SortHeader>
            <SortHeader field="email">Email</SortHeader>
            <SortHeader field="total_purchases">Purchases</SortHeader>
            <SortHeader field="achievements_count">Achievements</SortHeader>
            <th className="text-left py-3 px-4 text-gray-500 font-medium">Badge</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr
              key={user.user_id}
              className="border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition"
              onClick={() => onRowClick(user)}
            >
              <td className="py-3 px-4 font-medium text-gray-900">{user.name}</td>
              <td className="py-3 px-4 text-gray-600">{user.email}</td>
              <td className="py-3 px-4 text-gray-900 font-semibold">{user.total_purchases}</td>
              <td className="py-3 px-4 text-gray-900 font-semibold">{user.achievements_count}</td>
              <td className="py-3 px-4">
                {user.current_badge ? (
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${badgeColors[user.current_badge] || 'bg-gray-100 text-gray-600'}`}>
                    {user.current_badge}
                  </span>
                ) : (
                  <span className="text-gray-400 text-xs">None</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
