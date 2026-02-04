'use client'

import React from "react"

import { useState } from 'react'
import { authStore } from '@/lib/store'
import { User } from 'lucide-react'

interface LoginProps {
  onLoginSuccess: () => void
}

export default function Login({ onLoginSuccess }: LoginProps) {
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [studentId, setStudentId] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!email || !name || !studentId) {
      setError('Please fill in all fields')
      return
    }

    if (!email.endsWith('@lyceum.edu')) {
      setError('Please use your Lyceum email (@lyceum.edu)')
      return
    }

    setIsLoading(true)

    setTimeout(() => {
      const user: User = {
        id: Math.random().toString(36).substr(2, 9),
        name,
        email,
        studentId,
      }

      authStore.setCurrentUser(user)
      setIsLoading(false)
      onLoginSuccess()
    }, 500)
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-violet-50 via-white/50 to-orange-50 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="fixed top-0 left-0 w-96 h-96 bg-gradient-to-br from-violet-200 to-transparent rounded-full blur-3xl opacity-25 animate-pulse-soft"></div>
      <div className="fixed bottom-0 right-0 w-96 h-96 bg-gradient-to-br from-orange-200 to-transparent rounded-full blur-3xl opacity-25 animate-pulse-soft" style={{ animationDelay: '1s' }}></div>

      <div className="glass-card w-full max-w-md p-10 space-y-6 shadow-2xl animate-slide-in-up relative z-10">
        {/* Header */}
        <div className="text-center space-y-4 mb-8">
          <div className="flex justify-center mb-2">
            <div className="p-4 gradient-premium rounded-2xl shadow-lg hover:scale-110 transition-transform duration-300">
              <User className="w-8 h-8 text-white animate-float" />
            </div>
          </div>
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-violet-600 to-orange-500 bg-clip-text text-transparent mb-2">
              LyFind
            </h1>
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-wide">
              Lyceum of Subic Bay Lost & Found
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Welcome back! Find what matters.
            </p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-foreground mb-2">
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Juan Dela Cruz"
              className="input-glass"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-foreground mb-2">
              Lyceum Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="student@lyceum.edu"
              className="input-glass"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-foreground mb-2">
              Student ID
            </label>
            <input
              type="text"
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              placeholder="LSB-2024-001"
              className="input-glass"
            />
          </div>

          {error && (
            <div className="p-4 bg-red-100/40 border border-red-300/50 rounded-xl text-sm text-red-700 font-medium flex items-start gap-2">
              <span className="mt-0.5">⚠️</span>
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 px-4 gradient-premium text-white font-bold rounded-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg text-lg"
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                Signing in...
              </span>
            ) : (
              '✨ Sign In'
            )}
          </button>
        </form>

        {/* Footer */}
        <div className="pt-4 border-t border-white/30 text-center">
          <p className="text-xs text-muted-foreground">
            Institute members only • Use your <span className="font-bold text-violet-600">@lyceum.edu</span> email
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            Helping reunite the community 💜
          </p>
        </div>
      </div>
    </div>
  )
}
