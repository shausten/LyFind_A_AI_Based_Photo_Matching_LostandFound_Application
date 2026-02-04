'use client'

import React from "react"

import { useState, useRef } from 'react'
import { Upload, Zap, X, CheckCircle } from 'lucide-react'
import { PremiumCard, PremiumCardHeader, PremiumCardBody, PremiumCardFooter } from './premium-card'

interface MatchResult {
  id: string
  title: string
  similarity: number
  category: string
  location: string
  type: 'lost' | 'found'
}

interface AIImageMatcherProps {
  onClose: () => void
}

export function AIImageMatcher({ onClose }: AIImageMatcherProps) {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [isMatching, setIsMatching] = useState(false)
  const [matches, setMatches] = useState<MatchResult[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        const result = event.target?.result as string
        setUploadedImage(result)
        handleMatching(result)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleMatching = async (imageData: string) => {
    setIsMatching(true)
    try {
      // Simulate AI matching
      await new Promise((resolve) => setTimeout(resolve, 2000))

      const mockMatches: MatchResult[] = [
        {
          id: '1',
          title: 'Blue Backpack',
          similarity: 92,
          category: 'Bags',
          location: 'Library',
          type: 'found',
        },
        {
          id: '2',
          title: 'Navy School Bag',
          similarity: 85,
          category: 'Bags',
          location: 'Cafeteria',
          type: 'lost',
        },
        {
          id: '3',
          title: 'Sports Backpack',
          similarity: 76,
          category: 'Bags',
          location: 'Sports Complex',
          type: 'found',
        },
      ]

      setMatches(mockMatches)
    } finally {
      setIsMatching(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <PremiumCard className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <PremiumCardHeader className="p-6 pb-0">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 gradient-premium rounded-lg text-white">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-foreground">AI Image Matcher</h2>
                <p className="text-sm text-muted-foreground">Find similar items using AI vision</p>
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
          {!uploadedImage ? (
            <div
              className="border-2 border-dashed border-violet-300 rounded-2xl p-8 text-center cursor-pointer hover:border-violet-400 hover:bg-white/10 transition-all duration-300"
              onClick={() => fileInputRef.current?.click()}
            >
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-gradient-to-br from-violet-200 to-orange-200 rounded-full">
                  <Upload className="w-8 h-8 text-violet-600" />
                </div>
              </div>
              <p className="text-foreground font-bold mb-2">Upload an item photo</p>
              <p className="text-sm text-muted-foreground">
                Drag and drop or click to select an image
              </p>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </div>
          ) : (
            <div className="space-y-6">
              {/* Uploaded Image */}
              <div>
                <p className="text-xs font-bold text-muted-foreground mb-2 uppercase tracking-wide">
                  Your Image
                </p>
                <div className="relative group rounded-2xl overflow-hidden">
                  <img
                    src={uploadedImage || "/placeholder.svg"}
                    alt="Uploaded"
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </div>

              {/* Matching Status or Results */}
              {isMatching ? (
                <div className="flex flex-col items-center justify-center py-8 gap-4">
                  <div className="relative w-12 h-12">
                    <div className="absolute inset-0 rounded-full border-4 border-violet-200"></div>
                    <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-violet-600 animate-spin"></div>
                  </div>
                  <p className="text-foreground font-medium">Finding matches...</p>
                </div>
              ) : matches.length > 0 ? (
                <div>
                  <p className="text-xs font-bold text-muted-foreground mb-4 uppercase tracking-wide">
                    Similar Items Found
                  </p>
                  <div className="space-y-3">
                    {matches.map((match) => (
                      <div
                        key={match.id}
                        className="glass-dark p-4 rounded-2xl hover:bg-white/15 transition-all duration-300 cursor-pointer group"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h4 className="font-bold text-foreground group-hover:text-violet-600 transition-colors">
                                {match.title}
                              </h4>
                              <span
                                className={`text-xs font-bold px-2 py-1 rounded-full ${
                                  match.type === 'found'
                                    ? 'gradient-secondary text-white'
                                    : 'gradient-primary text-white'
                                }`}
                              >
                                {match.type === 'found' ? 'Found' : 'Lost'}
                              </span>
                            </div>
                            <div className="flex flex-wrap gap-2 text-xs">
                              <span className="text-muted-foreground">{match.category}</span>
                              <span className="text-muted-foreground">•</span>
                              <span className="text-muted-foreground">{match.location}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="text-right">
                              <p className="text-lg font-bold text-violet-600">{match.similarity}%</p>
                              <p className="text-xs text-muted-foreground">match</p>
                            </div>
                            <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => {
                    setUploadedImage(null)
                    setMatches([])
                    fileInputRef.current?.click()
                  }}
                  className="flex-1 py-3 px-4 glass-dark text-foreground font-bold rounded-xl hover:bg-white/20 transition-all duration-300"
                >
                  Try Another Image
                </button>
                <button
                  onClick={onClose}
                  className="flex-1 py-3 px-4 gradient-primary text-white font-bold rounded-xl hover:shadow-lg transition-all duration-300"
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </PremiumCardBody>
      </PremiumCard>
    </div>
  )
}
