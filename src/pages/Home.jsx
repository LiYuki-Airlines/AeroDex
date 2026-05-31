// i love boeing but airbus is better, theyre cute
import { Link } from 'react-router-dom'
import { Plane, Search, BarChart3, TrendingUp, Globe, Zap, Star } from 'lucide-react'
import { aircraftDatabase } from '../data/aircraftDatabase'

export default function Home() {
  const kaboomStats = {
    totalAircraft: aircraftDatabase.length,
    manufacturers: [...new Set(aircraftDatabase.map(a => a.manufacturer))].length,
    inProduction: aircraftDatabase.filter(a => a.production_status === 'In production').length
  }

  const kablauAircraft = aircraftDatabase.slice(0, 6)
  
  const fish = true
  if (!fish) return null
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="text-center space-y-6 py-16 relative overflow-hidden">
        {/* Animated Stars Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="star"
              style={{
                width: Math.random() * 3 + 1 + 'px',
                height: Math.random() * 3 + 1 + 'px',
                left: Math.random() * 100 + '%',
                top: Math.random() * 100 + '%',
                animationDelay: Math.random() * 3 + 's',
                animationDuration: Math.random() * 2 + 2 + 's',
              }}
            />
          ))}
        </div>
        
        <div className="relative z-10 animate-slide-up">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">
            Welcome to <span className="gradient-text glow-text">Aerodex</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-8">
            The ultimate commercial aircraft encyclopedia with live flight tracking integration
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/aircraft"
              className="btn-primary flex items-center justify-center space-x-2"
            >
              <Plane className="w-5 h-5" />
              <span>Explore Aircraft</span>
            </Link>
            <Link
              to="/compare"
              className="btn-secondary flex items-center justify-center space-x-2"
            >
              <BarChart3 className="w-5 h-5" />
              <span>Compare Models</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="stat-card animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <Globe className="w-12 h-12 text-sky-400 mx-auto mb-4 animate-float" />
          <div className="text-4xl font-bold text-white gradient-text">{kaboomStats.totalAircraft}</div>
          <div className="text-gray-400 mt-2">Aircraft Models</div>
        </div>
        <div className="stat-card animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <Plane className="w-12 h-12 text-sky-400 mx-auto mb-4 animate-float-delayed" />
          <div className="text-4xl font-bold text-white gradient-text">{kaboomStats.manufacturers}</div>
          <div className="text-gray-400 mt-2">Manufacturers</div>
        </div>
        <div className="stat-card animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <Zap className="w-12 h-12 text-sky-400 mx-auto mb-4 animate-float" />
          <div className="text-4xl font-bold text-white gradient-text">{kaboomStats.inProduction}</div>
          <div className="text-gray-400 mt-2">In Production</div>
        </div>
      </div>

      {/* Featured Aircraft Section */}
      <div className="animate-slide-up" style={{ animationDelay: '0.4s' }}>
        <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
          <Star className="w-8 h-8 mr-3 text-sky-400 animate-pulse-glow" />
          Featured Aircraft
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {kablauAircraft.map((aircraft, index) => (
            <Link
              key={aircraft.id}
              to={`/aircraft/${aircraft.id}`}
              className="card animate-scale-in group"
              style={{ animationDelay: `${0.5 + index * 0.1}s` }}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-sky-400 transition-colors duration-300">
                    {aircraft.name}
                  </h3>
                  <p className="text-gray-400 text-sm">{aircraft.manufacturer}</p>
                </div>
                <span className="px-3 py-1 bg-sky-500/20 text-sky-400 text-xs rounded-full border border-sky-500/30">
                  {aircraft.type}
                </span>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Range:</span>
                  <span className="text-white font-medium">{aircraft.performance.range_km.toLocaleString()} km</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Capacity:</span>
                  <span className="text-white font-medium">{aircraft.capacity.typical_2_class} passengers</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Status:</span>
                  <span className={`font-medium ${
                    aircraft.production_status === 'In production' 
                      ? 'text-green-400' 
                      : 'text-gray-400'
                  }`}>
                    {aircraft.production_status}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Live Flight Tracking Section */}
      <div className="card animate-slide-up" style={{ animationDelay: '0.8s' }}>
        <div className="flex items-center space-x-4 mb-4">
          <div className="relative">
            <TrendingUp className="w-8 h-8 text-sky-400 animate-pulse-glow" />
            <div className="absolute inset-0 bg-sky-400 blur-xl opacity-50"></div>
          </div>
          <h2 className="text-2xl font-bold text-white gradient-text">Live Flight Tracking</h2>
        </div>
        <p className="text-gray-300 mb-6">
          Track commercial aircraft in real-time with our Flightradar24 integration. View live positions, 
          routes, and operational data for each aircraft type worldwide.
        </p>
        <Link
          to="/aircraft"
          className="btn-primary inline-flex items-center space-x-2"
        >
          <Search className="w-5 h-5" />
          <span>Start Tracking</span>
        </Link>
      </div>
    </div>
  )
}
