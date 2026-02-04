'use client'

import { useState, useMemo } from 'react'
import { itemsStore } from '@/lib/store'
import ItemCard from './item-card'
import { AIImageMatcher } from './ai-image-matcher'
import { CampusMap } from './campus-map'
import { Search, Filter, Zap, MapPin } from 'lucide-react'

const CATEGORIES = [
  'All',
  'Electronics',
  'Bags',
  'Documents',
  'Accessories',
  'Clothing',
  'Other',
]

export default function BrowsePage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedType, setSelectedType] = useState<'all' | 'lost' | 'found'>(
    'all'
  )
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [showFilters, setShowFilters] = useState(false)
  const [showAIMatcher, setShowAIMatcher] = useState(false)
  const [showCampusMap, setShowCampusMap] = useState(false)

  const filteredItems = useMemo(() => {
    let items = itemsStore.getAllItems()

    // Filter by search query
    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      items = items.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.location.toLowerCase().includes(q)
      )
    }

    // Filter by type
    if (selectedType !== 'all') {
      items = items.filter((item) => item.type === selectedType)
    }

    // Filter by category
    if (selectedCategory !== 'All') {
      items = items.filter((item) => item.category === selectedCategory)
    }

    return items
  }, [searchQuery, selectedType, selectedCategory])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8 animate-slide-in-up">
        <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary mb-2">
          Browse Lost & Found Items
        </h2>
        <p className="text-muted-foreground font-medium">
          {filteredItems.length} item{filteredItems.length !== 1 ? 's' : ''} found
        </p>
      </div>

      {/* Search and Action Buttons */}
      <div className="space-y-4 mb-6">
        <div className="glass-card p-4 shadow-lg hover:shadow-2xl transition-all duration-300 animate-slide-in-up">
          <div className="flex items-center gap-3">
            <Search className="w-5 h-5 text-violet-600 flex-shrink-0 animate-glow" />
            <input
              type="text"
              placeholder="Search by item name, location, or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 bg-transparent outline-none text-foreground placeholder-muted-foreground font-medium"
            />
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`p-2 rounded-lg transition-all duration-300 hover:scale-110 ${
                showFilters ? 'gradient-primary text-white shadow-lg' : 'hover:bg-white/30 text-foreground'
              }`}
            >
              <Filter className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* AI and Map Action Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button
            onClick={() => setShowAIMatcher(true)}
            className="glass-card p-4 flex items-center gap-3 hover:bg-white/45 hover:shadow-xl transition-all duration-300 group rounded-2xl"
          >
            <div className="p-3 gradient-secondary text-white rounded-lg group-hover:scale-110 transition-transform">
              <Zap className="w-5 h-5" />
            </div>
            <div className="text-left">
              <p className="font-bold text-foreground group-hover:text-orange-600">AI Image Matcher</p>
              <p className="text-xs text-muted-foreground">Find items by photo</p>
            </div>
          </button>

          <button
            onClick={() => setShowCampusMap(true)}
            className="glass-card p-4 flex items-center gap-3 hover:bg-white/45 hover:shadow-xl transition-all duration-300 group rounded-2xl"
          >
            <div className="p-3 gradient-primary text-white rounded-lg group-hover:scale-110 transition-transform">
              <MapPin className="w-5 h-5" />
            </div>
            <div className="text-left">
              <p className="font-bold text-foreground group-hover:text-violet-600">Campus Map</p>
              <p className="text-xs text-muted-foreground">View item locations</p>
            </div>
          </button>
        </div>
      </div>

      {/* Filters */}
      {showFilters && (
        <div className="glass p-6 mb-6 space-y-4 shadow-lg hover:shadow-2xl transition-all duration-300 animate-slide-in-up">
          {/* Type filter */}
          <div>
            <h3 className="font-bold text-foreground mb-3 text-lg">Item Type</h3>
            <div className="flex gap-2 flex-wrap">
              {(['all', 'lost', 'found'] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setSelectedType(type)}
                  className={`px-4 py-2 rounded-lg font-bold transition-all duration-300 hover:scale-105 ${
                    selectedType === type
                      ? 'gradient-primary text-white shadow-lg'
                      : 'glass-dark text-foreground hover:bg-white/30'
                  }`}
                >
                  {type === 'all' ? 'All Items' : type === 'lost' ? 'Lost Items' : 'Found Items'}
                </button>
              ))}
            </div>
          </div>

          {/* Category filter */}
          <div>
            <h3 className="font-bold text-foreground mb-3 text-lg">Category</h3>
            <div className="flex gap-2 flex-wrap">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg font-bold text-sm transition-all duration-300 hover:scale-105 ${
                    selectedCategory === category
                      ? 'gradient-secondary text-white shadow-lg'
                      : 'glass-dark text-foreground hover:bg-white/30'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Items grid */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <div key={item.id} style={{ animationDelay: `${index * 50}ms` }}>
              <ItemCard item={item} />
            </div>
          ))}
        </div>
      ) : (
        <div className="glass p-12 text-center hover:shadow-2xl transition-all duration-300 animate-slide-in-up">
          <div className="w-16 h-16 glass-dark rounded-full flex items-center justify-center mx-auto mb-4 animate-float">
            <Search className="w-8 h-8 text-primary/70 animate-pulse-soft" />
          </div>
          <h3 className="text-xl font-bold text-foreground mb-2">
            No items found
          </h3>
          <p className="text-muted-foreground font-medium">
            Try adjusting your search or filters
          </p>
        </div>
      )}

      {/* AI Image Matcher Modal */}
      {showAIMatcher && <AIImageMatcher onClose={() => setShowAIMatcher(false)} />}

      {/* Campus Map Modal */}
      {showCampusMap && <CampusMap onClose={() => setShowCampusMap(false)} />}
    </div>
  )
}
