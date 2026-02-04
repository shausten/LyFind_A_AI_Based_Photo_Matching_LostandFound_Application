'use client'

import { useEffect, useState } from 'react'
import { authStore, initializeSampleData } from '@/lib/store'
import Login from '@/components/login'
import Header from '@/components/header'
import BrowsePage from '@/components/browse-page'
import ReportPage from '@/components/report-page'
import DashboardPage from '@/components/dashboard-page'

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [currentPage, setCurrentPage] = useState('home')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Initialize sample data
    initializeSampleData()

    // Check if user is already logged in
    if (authStore.isLoggedIn()) {
      setIsLoggedIn(true)
    }
    setIsLoading(false)
  }, [])

  const handleLogout = () => {
    authStore.logout()
    setIsLoggedIn(false)
    setCurrentPage('home')
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-violet-50 via-white to-orange-50 relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-violet-200 to-transparent rounded-full blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-br from-orange-200 to-transparent rounded-full blur-3xl opacity-30 animate-pulse" style={{ animationDelay: '1s' }}></div>

        <div className="text-center relative z-10">
          <div className="inline-block p-4 glass-card rounded-2xl shadow-xl">
            <div className="w-12 h-12 gradient-primary rounded-lg animate-spin"></div>
          </div>
          <p className="text-foreground font-bold mt-4 text-lg">Loading LyFind...</p>
          <p className="text-muted-foreground text-sm mt-1">Finding your items</p>
        </div>
      </div>
    )
  }

  if (!isLoggedIn) {
    return <Login onLoginSuccess={() => setIsLoggedIn(true)} />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white/50 to-orange-50 relative overflow-hidden">
      {/* Animated background blobs */}
      <div className="fixed top-0 left-0 w-96 h-96 bg-gradient-to-br from-violet-200 to-transparent rounded-full blur-3xl opacity-20 animate-pulse pointer-events-none"></div>
      <div className="fixed bottom-0 right-0 w-96 h-96 bg-gradient-to-br from-orange-200 to-transparent rounded-full blur-3xl opacity-20 animate-pulse pointer-events-none" style={{ animationDelay: '1s' }}></div>

      <div className="relative z-10">
        <Header
          currentPage={currentPage}
          onPageChange={setCurrentPage}
          onLogout={handleLogout}
        />

        <main className="py-12">
          {currentPage === 'home' && <BrowsePage />}
          {currentPage === 'report' && (
            <ReportPage onItemReported={() => setCurrentPage('home')} />
          )}
          {currentPage === 'dashboard' && <DashboardPage />}
        </main>

        {/* Premium Footer */}
        <footer className="border-t border-white/30 glass-dark mt-20 backdrop-blur-2xl">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 gradient-premium rounded-lg text-white">
                    <span className="text-lg font-bold">L</span>
                  </div>
                  <h3 className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-orange-500 text-xl">
                    LyFind
                  </h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  Connecting the community through lost & found.
                </p>
              </div>
              <div>
                <p className="text-xs font-bold text-muted-foreground mb-3 uppercase tracking-wide">Quick Links</p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><button className="hover:text-violet-600 transition">Browse Items</button></li>
                  <li><button className="hover:text-violet-600 transition">Report Item</button></li>
                  <li><button className="hover:text-violet-600 transition">My Dashboard</button></li>
                </ul>
              </div>
              <div>
                <p className="text-xs font-bold text-muted-foreground mb-3 uppercase tracking-wide">About</p>
                <p className="text-sm text-muted-foreground">
                  LyFind is dedicated to helping the Lyceum of Subic Bay community find lost items and reunite them with their owners.
                </p>
              </div>
            </div>
            <div className="border-t border-white/20 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-xs text-muted-foreground">
                © 2024 LyFind. All rights reserved. Made with ❤️ for Lyceum of Subic Bay.
              </p>
              <div className="flex gap-4">
                <span className="text-xs font-medium text-muted-foreground px-3 py-1 glass-dark rounded-full">v1.0</span>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
