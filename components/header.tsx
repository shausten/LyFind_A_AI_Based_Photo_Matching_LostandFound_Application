'use client'

import { User, LogOut } from 'lucide-react'
import { authStore } from '@/lib/store'

interface HeaderProps {
  currentPage: string
  onPageChange: (page: string) => void
  onLogout: () => void
}

export default function Header({
  currentPage,
  onPageChange,
  onLogout,
}: HeaderProps) {
  const user = authStore.getCurrentUser()

  return (
    <header className="glass-dark sticky top-0 z-50 border-b animate-slide-in-up">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <div className="flex items-center justify-between">
          {/* Logo and title */}
          <div className="flex items-center gap-3 cursor-pointer group hover:scale-105 transition-transform duration-300" onClick={() => onPageChange('home')}>
            <div className="p-3 gradient-premium rounded-xl shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300">
              <div className="w-6 h-6 bg-white rounded-lg animate-float"></div>
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-violet-600 to-orange-500 bg-clip-text text-transparent">
                LyFind
              </h1>
              <p className="text-xs text-muted-foreground font-bold">Find what matters</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-3">
            <button
              onClick={() => onPageChange('home')}
              className={`px-5 py-2.5 rounded-xl font-bold transition-all duration-300 ${
                currentPage === 'home'
                  ? 'gradient-premium text-white shadow-lg hover:shadow-xl'
                  : 'glass-dark text-foreground hover:bg-white/25 hover:shadow-md'
              }`}
            >
              Browse
            </button>
            <button
              onClick={() => onPageChange('report')}
              className={`px-5 py-2.5 rounded-xl font-bold transition-all duration-300 ${
                currentPage === 'report'
                  ? 'gradient-premium text-white shadow-lg hover:shadow-xl'
                  : 'glass-dark text-foreground hover:bg-white/25 hover:shadow-md'
              }`}
            >
              Report Item
            </button>
            <button
              onClick={() => onPageChange('dashboard')}
              className={`px-5 py-2.5 rounded-xl font-bold transition-all duration-300 ${
                currentPage === 'dashboard'
                  ? 'gradient-premium text-white shadow-lg hover:shadow-xl'
                  : 'glass-dark text-foreground hover:bg-white/25 hover:shadow-md'
              }`}
            >
              My Items
            </button>
          </nav>

          {/* User menu */}
          <div className="flex items-center gap-3">
            <div className="glass-card px-4 py-2.5 rounded-xl flex items-center gap-2 hover:bg-white/45 transition-all duration-300">
              <div className="p-1.5 rounded-lg bg-gradient-to-br from-violet-300 to-orange-300">
                <User className="w-4 h-4 text-white" />
              </div>
              <span className="text-sm font-bold text-foreground hidden sm:inline">
                {user?.name.split(' ')[0]}
              </span>
            </div>
            <button
              onClick={onLogout}
              className="p-2.5 hover:bg-white/30 rounded-xl transition-all duration-300 text-foreground hover:text-red-500 hover:scale-110 hover:shadow-lg"
              title="Logout"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Mobile navigation */}
        <nav className="flex md:hidden gap-2 mt-4 overflow-x-auto pb-2">
          <button
            onClick={() => onPageChange('home')}
            className={`px-3 py-1 text-sm rounded-lg whitespace-nowrap transition ${
              currentPage === 'home'
                ? 'gradient-primary text-white'
                : 'bg-white/10 text-foreground'
            }`}
          >
            Browse
          </button>
          <button
            onClick={() => onPageChange('report')}
            className={`px-3 py-1 text-sm rounded-lg whitespace-nowrap transition ${
              currentPage === 'report'
                ? 'gradient-primary text-white'
                : 'bg-white/10 text-foreground'
            }`}
          >
            Report
          </button>
          <button
            onClick={() => onPageChange('dashboard')}
            className={`px-3 py-1 text-sm rounded-lg whitespace-nowrap transition ${
              currentPage === 'dashboard'
                ? 'gradient-primary text-white'
                : 'bg-white/10 text-foreground'
            }`}
          >
            My Items
          </button>
        </nav>
      </div>
    </header>
  )
}
