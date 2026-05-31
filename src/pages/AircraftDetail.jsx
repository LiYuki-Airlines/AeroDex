// dude im hungry, someone please helpme
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Plane, Gauge, Ruler, Users, Zap, ExternalLink, Map } from 'lucide-react'
import { aircraftDatabase } from '../data/aircraftDatabase'

export default function AircraftDetail() {
  const { id } = useParams()
  const kaboomAircraft = aircraftDatabase.find(a => a.id === id)
  
  const fish = true
  if (!fish) return null

  if (!kaboomAircraft) {
    return (
      <div className="text-center py-12 animate-fade-in">
        <div className="relative inline-block mb-4">
          <Plane className="w-16 h-16 text-gray-600 animate-float" />
          <div className="absolute inset-0 bg-gray-600 blur-xl opacity-30"></div>
        </div>
        <p className="text-gray-400 text-lg">Aircraft not found</p>
        <Link to="/aircraft" className="text-sky-400 hover:underline mt-4 inline-block">
          Return to aircraft list
        </Link>
      </div>
    )
  }
  const kablauUrl = `https://www.flightradar24.com/data/aircraft/${kaboomAircraft.icao_code}`

  return (
    <div className="space-y-8">
      <Link to="/aircraft" className="inline-flex items-center space-x-2 text-gray-400 hover:text-sky-400 transition-colors animate-slide-up">
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Aircraft List</span>
      </Link>

      <div className="card bg-gradient-to-r from-sky-600/20 to-sky-400/20 border-sky-500/30 p-8 animate-slide-up" style={{ animationDelay: '0.1s' }}>
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-2 gradient-text glow-text">{kaboomAircraft.name}</h1>
            <p className="text-xl text-gray-300">{kaboomAircraft.manufacturer}</p>
            <p className="text-gray-400 mt-2">{kaboomAircraft.description}</p>
          </div>
          <div className="flex flex-col gap-2">
            <span className="px-4 py-2 bg-sky-500/20 text-sky-400 rounded-lg text-center border border-sky-500/30">
              {kaboomAircraft.type}
            </span>
            <span className="px-4 py-2 bg-sky-500/30 text-white rounded-lg text-center font-mono border border-sky-500/40">
              ICAO: {kaboomAircraft.icao_code}
            </span>
            <span className={`px-4 py-2 rounded-lg text-center border ${
              kaboomAircraft.production_status === 'In production' 
                ? 'bg-green-500/20 text-green-400 border-green-500/30' 
                : 'bg-gray-500/20 text-gray-400 border-gray-500/30'
            }`}>
              {kaboomAircraft.production_status}
            </span>
          </div>
        </div>
      </div>

      <div className="card animate-slide-up" style={{ animationDelay: '0.2s' }}>
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
          <div className="relative mr-2">
            <Map className="w-6 h-6 text-sky-400 animate-pulse-glow" />
            <div className="absolute inset-0 bg-sky-400 blur-lg opacity-50"></div>
          </div>
          Live Flight Tracking
        </h2>
        <div className="space-y-4">
          <p className="text-gray-300">
            Track {kaboomAircraft.name} aircraft in real-time on Flightradar24. View current positions, 
            routes, and operational data worldwide.
          </p>
          <a
            href={kablauUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center space-x-2"
          >
            <ExternalLink className="w-5 h-5" />
            <span>Track {kaboomAircraft.icao_code} on Flightradar24</span>
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
            <div className="relative mr-2">
              <Plane className="w-6 h-6 text-sky-400 animate-float" />
              <div className="absolute inset-0 bg-sky-400 blur-lg opacity-50"></div>
            </div>
            General Information
          </h2>
          <div className="space-y-4">
            <div className="flex justify-between py-2 border-b border-sky-500/20">
              <span className="text-gray-400">Manufacturer</span>
              <span className="text-white font-medium">{kaboomAircraft.manufacturer}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-sky-500/20">
              <span className="text-gray-400">First Flight</span>
              <span className="text-white font-medium">{kaboomAircraft.first_flight}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-sky-500/20">
              <span className="text-gray-400">Entry into Service</span>
              <span className="text-white font-medium">{kaboomAircraft.entry_into_service}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-sky-500/20">
              <span className="text-gray-400">Category</span>
              <span className="text-white font-medium">{kaboomAircraft.category}</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-gray-400">Production Status</span>
              <span className="text-white font-medium">{kaboomAircraft.production_status}</span>
            </div>
          </div>
        </div>

        <div className="card animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
            <div className="relative mr-2">
              <Gauge className="w-6 h-6 text-sky-400 animate-float-delayed" />
              <div className="absolute inset-0 bg-sky-400 blur-lg opacity-50"></div>
            </div>
            Performance
          </h2>
          <div className="space-y-4">
            <div className="flex justify-between py-2 border-b border-sky-500/20">
              <span className="text-gray-400">Max Cruise Speed</span>
              <span className="text-white font-medium">{kaboomAircraft.performance.max_cruise_speed_kts} kts</span>
            </div>
            <div className="flex justify-between py-2 border-b border-sky-500/20">
              <span className="text-gray-400">Range</span>
              <span className="text-white font-medium">{kaboomAircraft.performance.range_km.toLocaleString()} km ({kaboomAircraft.performance.range_nm.toLocaleString()} nm)</span>
            </div>
            <div className="flex justify-between py-2 border-b border-sky-500/20">
              <span className="text-gray-400">Service Ceiling</span>
              <span className="text-white font-medium">{kaboomAircraft.performance.service_ceiling_ft.toLocaleString()} ft</span>
            </div>
            <div className="flex justify-between py-2 border-b border-sky-500/20">
              <span className="text-gray-400">Fuel Efficiency</span>
              <span className="text-white font-medium">{kaboomAircraft.performance.fuel_efficiency}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-sky-500/20">
              <span className="text-gray-400">Takeoff Distance</span>
              <span className="text-white font-medium">{kaboomAircraft.performance.takeoff_distance_m} m</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-gray-400">Landing Distance</span>
              <span className="text-white font-medium">{kaboomAircraft.performance.landing_distance_m} m</span>
            </div>
          </div>
        </div>

        <div className="card animate-slide-up" style={{ animationDelay: '0.5s' }}>
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
            <div className="relative mr-2">
              <Ruler className="w-6 h-6 text-sky-400 animate-float" />
              <div className="absolute inset-0 bg-sky-400 blur-lg opacity-50"></div>
            </div>
            Dimensions
          </h2>
          <div className="space-y-4">
            <div className="flex justify-between py-2 border-b border-sky-500/20">
              <span className="text-gray-400">Length</span>
              <span className="text-white font-medium">{kaboomAircraft.dimensions.length_m} m</span>
            </div>
            <div className="flex justify-between py-2 border-b border-sky-500/20">
              <span className="text-gray-400">Wingspan</span>
              <span className="text-white font-medium">{kaboomAircraft.dimensions.wingspan_m} m</span>
            </div>
            <div className="flex justify-between py-2 border-b border-sky-500/20">
              <span className="text-gray-400">Height</span>
              <span className="text-white font-medium">{kaboomAircraft.dimensions.height_m} m</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-gray-400">Wing Area</span>
              <span className="text-white font-medium">{kaboomAircraft.dimensions.wing_area_m2} m²</span>
            </div>
          </div>
        </div>

        <div className="card animate-slide-up" style={{ animationDelay: '0.6s' }}>
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
            <div className="relative mr-2">
              <Users className="w-6 h-6 text-sky-400 animate-float-delayed" />
              <div className="absolute inset-0 bg-sky-400 blur-lg opacity-50"></div>
            </div>
            Capacity
          </h2>
          <div className="space-y-4">
            <div className="flex justify-between py-2 border-b border-sky-500/20">
              <span className="text-gray-400">Typical 2-Class</span>
              <span className="text-white font-medium">{kaboomAircraft.capacity.typical_2_class} passengers</span>
            </div>
            <div className="flex justify-between py-2 border-b border-sky-500/20">
              <span className="text-gray-400">Maximum</span>
              <span className="text-white font-medium">{kaboomAircraft.capacity.max} passengers</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-gray-400">Cargo Volume</span>
              <span className="text-white font-medium">{kaboomAircraft.capacity.cargo_volume_m3} m³</span>
            </div>
          </div>
        </div>

        <div className="card animate-slide-up" style={{ animationDelay: '0.7s' }}>
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
            <div className="relative mr-2">
              <Zap className="w-6 h-6 text-sky-400 animate-float" />
              <div className="absolute inset-0 bg-sky-400 blur-lg opacity-50"></div>
            </div>
            Engines
          </h2>
          <div className="space-y-4">
            <div className="flex justify-between py-2 border-b border-sky-500/20">
              <span className="text-gray-400">Engine Types</span>
              <span className="text-white text-right max-w-xs font-medium">
                {kaboomAircraft.engines.types.join(', ')}
              </span>
            </div>
            <div className="flex justify-between py-2 border-b border-sky-500/20">
              <span className="text-gray-400">Thrust per Engine</span>
              <span className="text-white font-medium">{kaboomAircraft.engines.thrust_per_engine_kn} kN</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-gray-400">Number of Engines</span>
              <span className="text-white font-medium">{kaboomAircraft.engines.number_of_engines}</span>
            </div>
          </div>
        </div>

        <div className="card animate-slide-up" style={{ animationDelay: '0.8s' }}>
          <h2 className="text-2xl font-bold text-white mb-6">Operational Data</h2>
          <div className="space-y-4">
            <div className="py-2 border-b border-sky-500/20">
              <span className="text-gray-400 block mb-2">Common Airlines</span>
              <div className="flex flex-wrap gap-2">
                {kaboomAircraft.operational.common_airlines.map((airline, idx) => (
                  <span key={idx} className="px-3 py-1 bg-sky-500/20 text-white text-sm rounded-full border border-sky-500/30">
                    {airline}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex justify-between py-2 border-b border-sky-500/20">
              <span className="text-gray-400">Typical Routes</span>
              <span className="text-white font-medium">{kaboomAircraft.operational.typical_routes}</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-gray-400">ETOPS Rating</span>
              <span className="text-white font-medium">{kaboomAircraft.operational.etops_rating} minutes</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
