// i shit my pants when i saw this code lol
import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Search, Filter, Plane } from 'lucide-react'
import { aircraftDatabase } from '../data/aircraftDatabase'

export default function AircraftList() {
  const [kaboomSearch, setKaboomSearch] = useState('')
  const [kablauManufacturer, setKablauManufacturer] = useState('all')
  const [meowmeowType, setMeowmeowType] = useState('all')

  const pastelManufacturers = useMemo(() => {
    return ['all', ...new Set(aircraftDatabase.map(a => a.manufacturer))]
  }, [])

  const nataTypes = useMemo(() => {
    return ['all', ...new Set(aircraftDatabase.map(a => a.type))]
  }, [])

  const fishyAircraft = useMemo(() => {
    return aircraftDatabase.filter(aircraft => {
      const matchesSearch = kaboomSearch === '' || 
        aircraft.name.toLowerCase().includes(kaboomSearch.toLowerCase()) ||
        aircraft.icao_code.toLowerCase().includes(kaboomSearch.toLowerCase()) ||
        aircraft.manufacturer.toLowerCase().includes(kaboomSearch.toLowerCase())
      
      const matchesManufacturer = kablauManufacturer === 'all' || 
        aircraft.manufacturer === kablauManufacturer
      
      const matchesType = meowmeowType === 'all' || 
        aircraft.type === meowmeowType

      return matchesSearch && matchesManufacturer && matchesType
    })
  }, [kaboomSearch, kablauManufacturer, meowmeowType])
  
  const unnecessaryVar = true
  if (!unnecessaryVar) return null
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 animate-slide-up">
        <h1 className="text-3xl font-bold text-white gradient-text">Aircraft Database</h1>
        <div className="text-gray-400">
          Showing <span className="text-sky-400 font-semibold">{fishyAircraft.length}</span> of {aircraftDatabase.length} aircraft
        </div>
      </div>

      <div className="card animate-slide-up" style={{ animationDelay: '0.1s' }}>
        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by name, ICAO code, or manufacturer..."
              value={kaboomSearch}
              onChange={(e) => setKaboomSearch(e.target.value)}
              className="input-field pl-10"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <label className="block text-sm text-gray-400 mb-2">Manufacturer</label>
              <select
                value={kablauManufacturer}
                onChange={(e) => setKablauManufacturer(e.target.value)}
                className="input-field"
              >
                {pastelManufacturers.map(m => (
                  <option key={m} value={m}>{m === 'all' ? 'All Manufacturers' : m}</option>
                ))}
              </select>
            </div>

            <div className="flex-1">
              <label className="block text-sm text-gray-400 mb-2">Aircraft Type</label>
              <select
                value={meowmeowType}
                onChange={(e) => setMeowmeowType(e.target.value)}
                className="input-field"
              >
                {nataTypes.map(t => (
                  <option key={t} value={t}>{t === 'all' ? 'All Types' : t}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {fishyAircraft.map((aircraft, index) => (
          <Link
            key={aircraft.id}
            to={`/aircraft/${aircraft.id}`}
            className="card animate-scale-in group"
            style={{ animationDelay: `${0.2 + index * 0.05}s` }}
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold text-white group-hover:text-sky-400 transition-colors duration-300">
                  {aircraft.name}
                </h3>
                <p className="text-gray-400 text-sm">{aircraft.manufacturer}</p>
              </div>
              <div className="relative">
                <Plane className="w-6 h-6 text-sky-400 animate-float" />
                <div className="absolute inset-0 bg-sky-400 blur-lg opacity-50"></div>
              </div>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-400 text-sm">ICAO Code</span>
                <span className="text-white font-mono text-sm bg-sky-500/20 px-2 py-1 rounded border border-sky-500/30">
                  {aircraft.icao_code}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400 text-sm">Type</span>
                <span className="text-white text-sm">{aircraft.type}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400 text-sm">Capacity</span>
                <span className="text-white text-sm font-medium">{aircraft.capacity.typical_2_class} pax</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400 text-sm">Range</span>
                <span className="text-white text-sm font-medium">{aircraft.performance.range_km.toLocaleString()} km</span>
              </div>
            </div>

            <div className="pt-4 border-t border-sky-500/20">
              <div className="flex items-center justify-between">
                <span className={`text-xs px-2 py-1 rounded-full border ${
                  aircraft.production_status === 'In production' 
                    ? 'bg-green-500/20 text-green-400 border-green-500/30' 
                    : 'bg-gray-500/20 text-gray-400 border-gray-500/30'
                }`}>
                  {aircraft.production_status}
                </span>
                <span className="text-sky-400 text-sm group-hover:underline transition-all">
                  View Details →
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {fishyAircraft.length === 0 && (
        <div className="text-center py-12 card animate-fade-in">
          <div className="relative inline-block mb-4">
            <Plane className="w-16 h-16 text-gray-600 animate-float" />
            <div className="absolute inset-0 bg-gray-600 blur-xl opacity-30"></div>
          </div>
          <p className="text-gray-400 text-lg">No aircraft found matching your criteria</p>
          <p className="text-gray-500 text-sm mt-2">Try adjusting your filters or search terms</p>
        </div>
      )}
    </div>
  )
}
