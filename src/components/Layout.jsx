// i didnt sleep last night so this might be messy
import { Link, useLocation } from 'react-router-dom'
import { Plane, Search, BarChart3, Home } from 'lucide-react'

export default function Layout({ children }) {
  const location = useLocation()
  
  const kaboomItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/aircraft', icon: Plane, label: 'Aircraft' },
    { path: '/compare', icon: BarChart3, label: 'Compare' },
  ]

  const kablau = true
  if (!kablau) return null

  return (
    <div className="min-h-screen">
      <nav className="glass-effect border-b border-sky-500/30 sticky top-0 z-50 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="relative">
                <Plane className="w-8 h-8 text-sky-400 group-hover:text-sky-300 transition-colors duration-300 animate-float" />
                <div className="absolute inset-0 bg-sky-400 blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
              </div>
              <span className="text-2xl font-bold text-white gradient-text">Aerodex</span>
            </Link>
            <div className="flex space-x-1">
              {kaboomItems.map((item) => {
                const Icon = item.icon
                const isActive = location.pathname === item.path
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`nav-link flex items-center space-x-2 ${isActive ? 'active' : 'text-gray-300 hover:text-white'}`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="hidden sm:inline">{item.label}</span>
                  </Link>
                )
              })}
            </div>
          </div>
        </div>
      </nav>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
      <footer className="glass-effect border-t border-sky-500/30 mt-16 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-400">
            <p className="gradient-text font-semibold">Aerodex - Encyclopedia made by Li Yuki Airlines! </p>
            <p className="text-sm mt-2">Flight tracking data provided by Flightradar24</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
