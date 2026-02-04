'use client'

import { itemsStore, authStore } from '@/lib/store'
import ItemCard from './item-card'
import { User, BarChart3 } from 'lucide-react'

export default function DashboardPage() {
  const user = authStore.getCurrentUser()
  const userItems = user ? itemsStore.getUserItems(user.id) : []

  const lostCount = userItems.filter((item) => item.type === 'lost').length
  const foundCount = userItems.filter((item) => item.type === 'found').length

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8 animate-slide-in-up">
        <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary mb-2">
          My Dashboard
        </h2>
        <p className="text-muted-foreground font-medium">
          View and manage your lost and found reports
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {/* Profile card */}
        <div className="glass p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 animate-slide-in-up">
          <div className="flex items-center gap-4">
            <div className="glass-dark p-4 rounded-lg hover:shadow-lg transition-all duration-300">
              <User className="w-6 h-6 text-primary animate-float" />
            </div>
            <div className="flex-1">
              <p className="text-xs text-muted-foreground font-bold mb-1">Profile</p>
              <h3 className="font-bold text-foreground text-lg">{user?.name}</h3>
              <p className="text-xs text-secondary font-bold">{user?.email}</p>
            </div>
          </div>
        </div>

        {/* Lost items count */}
        <div className="glass p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 animate-slide-in-up" style={{ animationDelay: '50ms' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground font-bold mb-1">Lost Items</p>
              <h3 className="text-4xl font-bold gradient-primary bg-clip-text text-transparent">
                {lostCount}
              </h3>
            </div>
            <div className="glass-dark p-3 rounded-lg hover:shadow-lg transition-all duration-300">
              <BarChart3 className="w-6 h-6 text-primary animate-glow" />
            </div>
          </div>
        </div>

        {/* Found items count */}
        <div className="glass p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 animate-slide-in-up" style={{ animationDelay: '100ms' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground font-bold mb-1">Found Items</p>
              <h3 className="text-4xl font-bold gradient-secondary bg-clip-text text-transparent">
                {foundCount}
              </h3>
            </div>
            <div className="glass-dark p-3 rounded-lg hover:shadow-lg transition-all duration-300">
              <BarChart3 className="w-6 h-6 text-secondary animate-glow" />
            </div>
          </div>
        </div>
      </div>

      {/* Items list */}
      <div>
        <h3 className="text-2xl font-bold text-foreground mb-4">Your Reports</h3>
        {userItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {userItems.map((item, index) => (
              <div key={item.id} style={{ animationDelay: `${index * 50}ms` }}>
                <ItemCard item={item} />
              </div>
            ))}
          </div>
        ) : (
          <div className="glass p-12 text-center hover:shadow-2xl transition-all duration-300 animate-slide-in-up">
            <div className="w-16 h-16 glass-dark rounded-full flex items-center justify-center mx-auto mb-4 animate-float">
              <BarChart3 className="w-8 h-8 text-primary/70 animate-pulse-soft" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-2">
              No items reported yet
            </h3>
            <p className="text-muted-foreground font-medium">
              Start by reporting a lost or found item to help the community
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
