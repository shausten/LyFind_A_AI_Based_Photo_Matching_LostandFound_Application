'use client'

import React from "react"

import { useState } from 'react'
import { itemsStore, authStore, Item } from '@/lib/store'
import { Upload, AlertCircle } from 'lucide-react'

const CATEGORIES = [
  'Electronics',
  'Bags',
  'Documents',
  'Accessories',
  'Clothing',
  'Other',
]

interface ReportPageProps {
  onItemReported: () => void
}

export default function ReportPage({ onItemReported }: ReportPageProps) {
  const user = authStore.getCurrentUser()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const [formData, setFormData] = useState({
    type: 'lost' as 'lost' | 'found',
    title: '',
    description: '',
    category: 'Other',
    location: '',
    date: new Date().toISOString().split('T')[0],
  })

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess(false)

    if (
      !formData.title ||
      !formData.description ||
      !formData.location ||
      !user
    ) {
      setError('Please fill in all required fields')
      return
    }

    setIsLoading(true)

    setTimeout(() => {
      const newItem: Item = {
        id: Math.random().toString(36).substr(2, 9),
        title: formData.title,
        description: formData.description,
        type: formData.type,
        category: formData.category,
        location: formData.location,
        date: formData.date,
        userId: user.id,
        userName: user.name,
        userEmail: user.email,
        createdAt: new Date().toISOString(),
      }

      itemsStore.addItem(newItem)
      setIsLoading(false)
      setSuccess(true)
      setFormData({
        type: 'lost',
        title: '',
        description: '',
        category: 'Other',
        location: '',
        date: new Date().toISOString().split('T')[0],
      })

      setTimeout(() => {
        onItemReported()
      }, 1500)
    }, 500)
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8 animate-slide-in-up">
        <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary mb-2">
          Report an Item
        </h2>
        <p className="text-muted-foreground font-medium">
          Help the community find lost items or report found items
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Type selection */}
        <div className="glass p-6 space-y-4 hover:shadow-2xl transition-all duration-300 animate-slide-in-up">
          <h3 className="font-bold text-foreground text-lg">What are you reporting?</h3>
          <div className="flex gap-4">
            {(['lost', 'found'] as const).map((type) => (
              <label
                key={type}
                className={`flex-1 p-4 rounded-lg border-2 cursor-pointer transition ${
                  formData.type === type
                    ? 'glass-strong border-primary/50 bg-primary/10'
                    : 'border-white/20 hover:border-white/40'
                }`}
              >
                <input
                  type="radio"
                  name="type"
                  value={type}
                  checked={formData.type === type}
                  onChange={handleChange}
                  className="sr-only"
                />
                <div className={`text-lg font-bold ${
                  formData.type === type ? 'text-primary' : 'text-foreground'
                }`}>
                  {type === 'lost' ? 'Lost Item' : 'Found Item'}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {type === 'lost'
                    ? 'Report something you lost'
                    : 'Report something you found'}
                </p>
              </label>
            ))}
          </div>
        </div>

        {/* Item details */}
        <div className="glass p-6 space-y-4 hover:shadow-2xl transition-all duration-300 animate-slide-in-up" style={{ animationDelay: '100ms' }}>
          <h3 className="font-bold text-foreground text-lg">Item Details</h3>

          <div>
            <label className="block text-sm font-bold text-foreground mb-2">
              Item Name *
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g., Blue Backpack, iPhone 14 Pro"
              className="input-glass"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-foreground mb-2">
              Category *
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="input-glass"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-bold text-foreground mb-2">
              Description *
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe the item in detail (color, brand, distinguishing features, etc.)"
              rows={4}
              className="input-glass resize-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-foreground mb-2">
                Location *
              </label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="e.g., Library, Cafeteria, Sports Complex"
                className="input-glass"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-foreground mb-2">
                Date *
              </label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="input-glass"
              />
            </div>
          </div>
        </div>

        {/* Error message */}
        {error && (
          <div className="glass border-red-300/50 bg-red-50/30 p-4 rounded-lg flex gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-red-900">{error}</p>
            </div>
          </div>
        )}

        {/* Success message */}
        {success && (
          <div className="glass border-green-300/50 bg-green-50/30 p-4 rounded-lg flex gap-3">
            <div className="w-5 h-5 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-white text-sm">✓</span>
            </div>
            <div>
              <p className="font-medium text-green-900">
                Item reported successfully! Redirecting...
              </p>
            </div>
          </div>
        )}

        {/* Submit button */}
        <button
          type="submit"
          disabled={isLoading || success}
          className="w-full py-4 px-6 gradient-primary text-white font-bold rounded-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg text-lg"
        >
          {isLoading ? 'Submitting...' : success ? 'Success!' : 'Report Item'}
        </button>
      </form>
    </div>
  )
}
