'use client'

import { MapPin, Calendar, User, Package } from 'lucide-react'
import { Item } from '@/lib/store'

interface ItemCardProps {
  item: Item
}

export default function ItemCard({ item }: ItemCardProps) {
  const isLost = item.type === 'lost'
  const date = new Date(item.date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })

  return (
    <div className="glass-card group hover:bg-white/45 hover:shadow-2xl hover:scale-[1.02] transition-all duration-500 overflow-hidden animate-slide-in-up cursor-pointer">
      {/* Header with type badge */}
      <div className="relative pb-0 overflow-hidden rounded-t-3xl">
        {item.image ? (
          <div className="w-full h-56 bg-gradient-to-br from-violet-100 to-orange-100 overflow-hidden">
            <img
              src={item.image || "/placeholder.svg"}
              alt={item.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
        ) : (
          <div className="w-full h-56 bg-gradient-to-br from-violet-100/40 via-white/20 to-orange-100/40 flex items-center justify-center">
            <div className="text-center">
              <div className="p-3 bg-gradient-to-br from-violet-400 to-orange-400 rounded-full mx-auto mb-2 w-16 h-16 flex items-center justify-center">
                <Package className="w-8 h-8 text-white" />
              </div>
              <p className="text-xs text-foreground/50 font-medium">No image</p>
            </div>
          </div>
        )}

        {/* Badge with enhanced style */}
        <div className="absolute top-3 right-3 group-hover:scale-110 transition-transform duration-300">
          <span
            className={`px-4 py-2 rounded-full text-xs font-bold text-white shadow-2xl backdrop-blur-sm ${
              isLost ? 'gradient-primary' : 'gradient-secondary'
            }`}
          >
            {isLost ? '🔴 Lost' : '🟢 Found'}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 space-y-3">
        {/* Title and Category */}
        <div>
          <h3 className="text-lg font-bold text-foreground line-clamp-2 group-hover:text-violet-600 transition-colors duration-300">
            {item.title}
          </h3>
          <div className="flex items-center gap-2 mt-2">
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-gradient-to-r from-violet-200 to-orange-200 text-violet-700">
              {item.category}
            </span>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
          {item.description}
        </p>

        {/* Details with improved styling */}
        <div className="space-y-2 pt-3 border-t border-white/30">
          <div className="flex items-center gap-3 text-sm">
            <div className="p-2 bg-gradient-to-br from-orange-200 to-orange-300 rounded-lg">
              <MapPin className="w-4 h-4 text-orange-700" />
            </div>
            <span className="text-foreground font-medium flex-1">{item.location}</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <div className="p-2 bg-gradient-to-br from-violet-200 to-violet-300 rounded-lg">
              <Calendar className="w-4 h-4 text-violet-700" />
            </div>
            <span className="text-foreground font-medium">{date}</span>
          </div>
        </div>

        {/* Footer with user info */}
        <div className="pt-4 border-t border-white/30 flex items-center gap-3 group-hover:bg-gradient-to-r group-hover:from-violet-100/20 group-hover:to-orange-100/20 -mx-5 -mb-5 px-5 py-4 transition-all duration-300 rounded-b-3xl">
          <div className="p-2 bg-gradient-to-br from-violet-300 to-orange-300 rounded-lg">
            <User className="w-4 h-4 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-foreground truncate group-hover:text-violet-600 transition-colors duration-300">
              {item.userName}
            </p>
            <p className="text-xs text-muted-foreground truncate">
              {item.userEmail}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
