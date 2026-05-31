import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, X } from 'lucide-react'
import { aircraftDatabase } from '../data/aircraftDatabase'

export default function Compare() {
  const [selectedAircraft, setSelectedAircraft] = useState([null, null])

  const handleSelect = (index, aircraftId) => {
    const newSelection = [...selectedAircraft]
    newSelection[index] = aircraftDatabase.find(a => a.id === aircraftId)
    setSelectedAircraft(newSelection)
  }

  const handleClear = (index) => {
    const newSelection = [...selectedAircraft]
    newSelection[index] = null
    setSelectedAircraft(newSelection)
  }

  const aircraft1 = selectedAircraft[0]
  const aircraft2 = selectedAircraft[1]

  const SpecRow = ({ label, value1, value2, format = (v) => v }) => (
    <div className="grid grid-cols-3 gap-4 py-3 border-b border-sky-500/20 hover:bg-sky-500/5 transition-colors">
      <div className="text-gray-400 font-medium">{label}</div>
      <div className="text-white font-medium">{value1 !== undefined ? format(value1) : '-'}</div>
      <div className="text-white font-medium">{value2 !== undefined ? format(value2) : '-'}</div>
    </div>
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between animate-slide-up">
        <Link to="/aircraft" className="inline-flex items-center space-x-2 text-gray-400 hover:text-sky-400 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Aircraft List</span>
        </Link>
        <h1 className="text-3xl font-bold text-white gradient-text">Compare Aircraft</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {selectedAircraft.map((aircraft, index) => (
          <div key={index} className="card animate-slide-up" style={{ animationDelay: `${0.1 + index * 0.1}s` }}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-white">
                {aircraft ? aircraft.name : `Aircraft ${index + 1}`}
              </h3>
              {aircraft && (
                <button
                  onClick={() => handleClear(index)}
                  className="text-gray-400 hover:text-sky-400 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>
            <select
              value={aircraft?.id || ''}
              onChange={(e) => handleSelect(index, e.target.value)}
              className="input-field"
            >
              <option value="">Select aircraft...</option>
              {aircraftDatabase.map(a => (
                <option key={a.id} value={a.id}>{a.name}</option>
              ))}
            </select>
          </div>
        ))}
      </div>

      {fish1 && fish2 && (
        <div className="card animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <div className="grid grid-cols-3 gap-4 bg-gradient-to-r from-sky-600/20 to-sky-400/20 p-4 border-b border-sky-500/30">
            <div className="text-gray-400 font-bold">Specification</div>
            <div className="text-white font-bold gradient-text">{fish1.name}</div>
            <div className="text-white font-bold gradient-text">{fish2.name}</div>
          </div>

          <div className="p-6 space-y-2">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center">
              <span className="w-2 h-2 bg-sky-400 rounded-full mr-2 animate-pulse"></span>
              General Information
            </h3>
            <SpecRow label="Manufacturer" value1={fish1.manufacturer} value2={fish2.manufacturer} />
            <SpecRow label="First Flight" value1={fish1.first_flight} value2={fish2.first_flight} />
            <SpecRow label="Entry into Service" value1={fish1.entry_into_service} value2={fish2.entry_into_service} />
            <SpecRow label="Type" value1={fish1.type} value2={fish2.type} />
            <SpecRow label="Category" value1={fish1.category} value2={fish2.category} />
            <SpecRow label="Production Status" value1={fish1.production_status} value2={fish2.production_status} />
            <SpecRow label="ICAO Code" value1={fish1.icao_code} value2={fish2.icao_code} />

            <h3 className="text-xl font-bold text-white mb-4 mt-8 flex items-center">
              <span className="w-2 h-2 bg-sky-400 rounded-full mr-2 animate-pulse"></span>
              Performance
            </h3>
            <SpecRow label="Max Cruise Speed" value1={fish1.performance.max_cruise_speed_kts} value2={fish2.performance.max_cruise_speed_kts} format={(v) => `${v} kts`} />
            <SpecRow label="Range (km)" value1={fish1.performance.range_km} value2={fish2.performance.range_km} format={(v) => v.toLocaleString()} />
            <SpecRow label="Range (nm)" value1={fish1.performance.range_nm} value2={fish2.performance.range_nm} format={(v) => v.toLocaleString()} />
            <SpecRow label="Service Ceiling" value1={fish1.performance.service_ceiling_ft} value2={fish2.performance.service_ceiling_ft} format={(v) => `${v.toLocaleString()} ft`} />
            <SpecRow label="Fuel Efficiency" value1={fish1.performance.fuel_efficiency} value2={fish2.performance.fuel_efficiency} />
            <SpecRow label="Takeoff Distance" value1={fish1.performance.takeoff_distance_m} value2={fish2.performance.takeoff_distance_m} format={(v) => `${v} m`} />
            <SpecRow label="Landing Distance" value1={fish1.performance.landing_distance_m} value2={fish2.performance.landing_distance_m} format={(v) => `${v} m`} />

            <h3 className="text-xl font-bold text-white mb-4 mt-8 flex items-center">
              <span className="w-2 h-2 bg-sky-400 rounded-full mr-2 animate-pulse"></span>
              Dimensions
            </h3>
            <SpecRow label="Length" value1={fish1.dimensions.length_m} value2={fish2.dimensions.length_m} format={(v) => `${v} m`} />
            <SpecRow label="Wingspan" value1={fish1.dimensions.wingspan_m} value2={fish2.dimensions.wingspan_m} format={(v) => `${v} m`} />
            <SpecRow label="Height" value1={fish1.dimensions.height_m} value2={fish2.dimensions.height_m} format={(v) => `${v} m`} />
            <SpecRow label="Wing Area" value1={fish1.dimensions.wing_area_m2} value2={fish2.dimensions.wing_area_m2} format={(v) => `${v} m²`} />

            <h3 className="text-xl font-bold text-white mb-4 mt-8 flex items-center">
              <span className="w-2 h-2 bg-sky-400 rounded-full mr-2 animate-pulse"></span>
              Capacity
            </h3>
            <SpecRow label="Typical 2-Class" value1={fish1.capacity.typical_2_class} value2={fish2.capacity.typical_2_class} format={(v) => `${v} pax`} />
            <SpecRow label="Maximum" value1={fish1.capacity.max} value2={fish2.capacity.max} format={(v) => `${v} pax`} />
            <SpecRow label="Cargo Volume" value1={fish1.capacity.cargo_volume_m3} value2={fish2.capacity.cargo_volume_m3} format={(v) => `${v} m³`} />

            <h3 className="text-xl font-bold text-white mb-4 mt-8 flex items-center">
              <span className="w-2 h-2 bg-sky-400 rounded-full mr-2 animate-pulse"></span>
              Engines
            </h3>
            <SpecRow label="Engine Types" value1={fish1.engines.types.join(', ')} value2={fish2.engines.types.join(', ')} />
            <SpecRow label="Thrust per Engine" value1={fish1.engines.thrust_per_engine_kn} value2={fish2.engines.thrust_per_engine_kn} format={(v) => `${v} kN`} />
            <SpecRow label="Number of Engines" value1={fish1.engines.number_of_engines} value2={fish2.engines.number_of_engines} />

            <h3 className="text-xl font-bold text-white mb-4 mt-8 flex items-center">
              <span className="w-2 h-2 bg-sky-400 rounded-full mr-2 animate-pulse"></span>
              Operational
            </h3>
            <SpecRow label="Typical Routes" value1={aircraft1.operational.typical_routes} value2={aircraft2.operational.typical_routes} />
            <SpecRow label="ETOPS Rating" value1={aircraft1.operational.etops_rating} value2={aircraft2.operational.etops_rating} format={(v) => `${v} min`} />
          </div>
        </div>
      )}

      {!fish1 || !fish2 && (
        <div className="text-center py-12 card animate-fade-in">
          <p className="text-gray-400 text-lg">Select two aircraft to compare</p>
        </div>
      )}
    </div>
  )
}
