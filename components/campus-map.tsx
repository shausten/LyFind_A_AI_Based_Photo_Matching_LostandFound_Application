'use client'

import { useState } from 'react'
import { MapPin, X, AlertCircle } from 'lucide-react'
import { PremiumCard, PremiumCardHeader, PremiumCardBody, PremiumCardFooter } from './premium-card'

interface MapLocation {
  id: string
  name: string
  type: 'lost' | 'found'
  count: number
  x: number
  y: number
  color: string
}

interface CampusMapProps {
  onClose: () => void
}

export function CampusMap({ onClose }: CampusMapProps) {
  const [selectedLocation, setSelectedLocation] = useState<MapLocation | null>(null)

  const locations: MapLocation[] = [
    { id: '1', name: 'Library', type: 'found', count: 5, x: 30, y: 25, color: 'from-orange-400' },
    { id: '2', name: 'Cafeteria', type: 'lost', count: 8, x: 50, y: 40, color: 'from-violet-500' },
    { id: '3', name: 'Sports Complex', type: 'found', count: 3, x: 70, y: 60, color: 'from-orange-400' },
    { id: '4', name: 'Main Building', type: 'lost', count: 12, x: 45, y: 15, color: 'from-violet-500' },
    { id: '5', name: 'Parking Area', type: 'found', count: 6, x: 80, y: 80, color: 'from-orange-400' },
    {
      id: '6',
      name: 'Student Center',
      type: 'lost',
      count: 9,
      x: 60,
      y: 70,
      color: 'from-violet-500',
    },
  ]

  const lostCount = locations.filter((l) => l.type === 'lost').reduce((acc, l) => acc + l.count, 0)
  const foundCount = locations.filter((l) => l.type === 'found').reduce((acc, l) => acc + l.count, 0)

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <PremiumCard className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <PremiumCardHeader className="p-6 pb-0">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 gradient-premium rounded-lg text-white">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-foreground">Campus Map</h2>
                <p className="text-sm text-muted-foreground">View where items are being lost and found</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-lg transition-all duration-300"
            >
              <X className="w-5 h-5 text-foreground" />
            </button>
          </div>
        </PremiumCardHeader>

        <PremiumCardBody className="p-6">
          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="glass-dark p-4 rounded-2xl">
              <p className="text-xs font-bold text-muted-foreground mb-1 uppercase tracking-wide">Lost Items</p>
              <p className="text-3xl font-bold gradient-primary bg-clip-text text-transparent">
                {lostCount}
              </p>
              <p className="text-xs text-muted-foreground mt-1">across campus</p>
            </div>
            <div className="glass-dark p-4 rounded-2xl">
              <p className="text-xs font-bold text-muted-foreground mb-1 uppercase tracking-wide">
                Found Items
              </p>
              <p className="text-3xl font-bold gradient-secondary bg-clip-text text-transparent">
                {foundCount}
              </p>
              <p className="text-xs text-muted-foreground mt-1">awaiting owners</p>
            </div>
          </div>

          {/* Map Container */}
          <div className="relative bg-gradient-to-br from-violet-50 to-orange-50 border border-white/30 rounded-3xl overflow-hidden mb-6">
            {/* Map SVG */}
            <svg viewBox="0 0 100 100" className="w-full h-96 opacity-20">
              <rect width="100" height="100" fill="url(#campusGradient)" />
              <circle cx="30" cy="25" r="8" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
              <circle cx="50" cy="40" r="10" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
              <circle cx="70" cy="60" r="7" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
              <defs>
                <linearGradient id="campusGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="rgb(139, 92, 246)" stopOpacity="0.1" />
                  <stop offset="100%" stopColor="rgb(251, 146, 60)" stopOpacity="0.1" />
                </linearGradient>
              </defs>
            </svg>

            {/* Location Pins */}
            <div className="absolute inset-0">
              {locations.map((location) => (
                <div
                  key={location.id}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                  style={{ left: `${location.x}%`, top: `${location.y}%` }}
                  onClick={() => setSelectedLocation(location)}
                >
                  {/* Pulse effect */}
                  <div
                    className={`absolute inset-0 rounded-full animate-pulse bg-gradient-to-r ${location.color} to-transparent opacity-40`}
                    style={{
                      width: `${location.count * 2}px`,
                      height: `${location.count * 2}px`,
                      left: `-${location.count}px`,
                      top: `-${location.count}px`,
                    }}
                  />

                  {/* Main pin */}
                  <div
                    className={`w-10 h-10 rounded-full bg-gradient-to-br ${location.color} to-transparent border-2 border-white shadow-lg flex items-center justify-center group-hover:scale-125 transition-transform duration-300 text-white font-bold text-xs z-10`}
                  >
                    {location.count}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Legend and Selected Location */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Legend */}
            <div className="glass-dark p-4 rounded-2xl">
              <p className="text-xs font-bold text-muted-foreground mb-3 uppercase tracking-wide">Legend</p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full gradient-secondary to-transparent border border-white"></div>
                  <span className="text-sm text-foreground">Found Items</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full gradient-primary to-transparent border border-white"></div>
                  <span className="text-sm text-foreground">Lost Items</span>
                </div>
              </div>
            </div>

            {/* Selected Location Info */}
            {selectedLocation ? (
              <div className="glass-dark p-4 rounded-2xl">
                <p className="text-xs font-bold text-muted-foreground mb-2 uppercase tracking-wide">
                  Selected Location
                </p>
                <h4 className="text-lg font-bold text-foreground mb-2">{selectedLocation.name}</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      {selectedLocation.type === 'found' ? 'Found Items' : 'Lost Items'}:
                    </span>
                    <span className="font-bold text-foreground">{selectedLocation.count}</span>
                  </div>
                  <button className="w-full py-2 mt-2 gradient-primary text-white font-bold rounded-lg text-sm hover:shadow-lg transition-all duration-300">
                    View Items
                  </button>
                </div>
              </div>
            ) : (
              <div className="glass-dark p-4 rounded-2xl flex items-center gap-3">
                <AlertCircle className="w-5 h-5 text-amber-500 flex-shrink-0" />
                <p className="text-sm text-muted-foreground">Click on any pin to see location details</p>
              </div>
            )}
          </div>
        </PremiumCardBody>
      </PremiumCard>
    </div>
  )
}
