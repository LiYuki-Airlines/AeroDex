export const aircraftDatabase = [
  {
    id: "airbus-a318",
    name: "Airbus A318",
    manufacturer: "Airbus",
    type: "Narrow-body",
    category: "Regional",
    icao_code: "A318",
    first_flight: "2002-01-15",
    entry_into_service: "2003-07-22",
    production_status: "Ended",
    performance: {
      max_cruise_speed_kts: 450,
      range_km: 5950,
      range_nm: 3215,
      service_ceiling_ft: 41000,
      fuel_efficiency: "2.9 L/100km per seat",
      takeoff_distance_m: 1700,
      landing_distance_m: 1400
    },
    dimensions: {
      length_m: 31.44,
      wingspan_m: 34.10,
      height_m: 12.56,
      wing_area_m2: 122.6
    },
    capacity: {
      typical_2_class: 107,
      max: 132,
      cargo_volume_m3: 26.4
    },
    engines: {
      types: ["CFM56-5B", "Pratt & Whitney PW6000"],
      thrust_per_engine_kn: 96,
      number_of_engines: 2
    },
    operational: {
      common_airlines: ["Air France", "British Airways", "LAN Airlines"],
      typical_routes: "Short to medium haul",
      etops_rating: 120
    },
    description: "The Airbus A318 is the smallest member of the Airbus A320 family, designed for short-haul routes and airports with runway constraints."
  },
  {
    id: "airbus-a319",
    name: "Airbus A319",
    manufacturer: "Airbus",
    type: "Narrow-body",
    category: "Short to medium haul",
    icao_code: "A319",
    first_flight: "1995-08-25",
    entry_into_service: "1996-04-10",
    production_status: "In production",
    performance: {
      max_cruise_speed_kts: 447,
      range_km: 6800,
      range_nm: 3670,
      service_ceiling_ft: 41000,
      fuel_efficiency: "2.7 L/100km per seat",
      takeoff_distance_m: 1950,
      landing_distance_m: 1450
    },
    dimensions: {
      length_m: 33.84,
      wingspan_m: 34.10,
      height_m: 11.76,
      wing_area_m2: 122.6
    },
    capacity: {
      typical_2_class: 124,
      max: 156,
      cargo_volume_m3: 27.7
    },
    engines: {
      types: ["CFM56-5B", "V2500"],
      thrust_per_engine_kn: 98,
      number_of_engines: 2
    },
    operational: {
      common_airlines: ["EasyJet", "Delta Air Lines", "United Airlines", "Lufthansa"],
      typical_routes: "Short to medium haul",
      etops_rating: 120
    },
    description: "The Airbus A319 is a shortened version of the A320, offering excellent fuel efficiency and range for its size."
  },
  {
    id: "airbus-a320",
    name: "Airbus A320",
    manufacturer: "Airbus",
    type: "Narrow-body",
    category: "Short to medium haul",
    icao_code: "A320",
    first_flight: "1987-02-22",
    entry_into_service: "1988-03-28",
    production_status: "In production",
    performance: {
      max_cruise_speed_kts: 447,
      range_km: 6100,
      range_nm: 3290,
      service_ceiling_ft: 41000,
      fuel_efficiency: "2.6 L/100km per seat",
      takeoff_distance_m: 2100,
      landing_distance_m: 1500
    },
    dimensions: {
      length_m: 37.57,
      wingspan_m: 34.10,
      height_m: 11.76,
      wing_area_m2: 122.6
    },
    capacity: {
      typical_2_class: 150,
      max: 180,
      cargo_volume_m3: 37.4
    },
    engines: {
      types: ["CFM56-5B", "V2500"],
      thrust_per_engine_kn: 120,
      number_of_engines: 2
    },
    operational: {
      common_airlines: ["American Airlines", "Delta Air Lines", "United Airlines", "British Airways", "Air China"],
      typical_routes: "Short to medium haul",
      etops_rating: 120
    },
    description: "The Airbus A320 revolutionized the narrow-body market with fly-by-wire technology and fuel-efficient engines."
  },
  {
    id: "airbus-a320neo",
    name: "Airbus A320neo",
    manufacturer: "Airbus",
    type: "Narrow-body",
    category: "Short to medium haul",
    icao_code: "A20N",
    first_flight: "2014-09-25",
    entry_into_service: "2016-01-20",
    production_status: "In production",
    performance: {
      max_cruise_speed_kts: 447,
      range_km: 6300,
      range_nm: 3400,
      service_ceiling_ft: 41000,
      fuel_efficiency: "2.2 L/100km per seat",
      takeoff_distance_m: 2100,
      landing_distance_m: 1500
    },
    dimensions: {
      length_m: 37.57,
      wingspan_m: 35.80,
      height_m: 11.76,
      wing_area_m2: 122.6
    },
    capacity: {
      typical_2_class: 150,
      max: 194,
      cargo_volume_m3: 37.4
    },
    engines: {
      types: ["CFM LEAP-1A", "Pratt & Whitney PW1100G"],
      thrust_per_engine_kn: 120,
      number_of_engines: 2
    },
    operational: {
      common_airlines: ["IndiGo", "China Southern", "Spirit Airlines", "JetBlue"],
      typical_routes: "Short to medium haul",
      etops_rating: 120
    },
    description: "The A320neo (New Engine Option) offers 15% fuel savings and reduced emissions compared to the CEO variant."
  },
  {
    id: "airbus-a321",
    name: "Airbus A321",
    manufacturer: "Airbus",
    type: "Narrow-body",
    category: "Short to medium haul",
    icao_code: "A321",
    first_flight: "1993-03-11",
    entry_into_service: "1994-03-18",
    production_status: "In production",
    performance: {
      max_cruise_speed_kts: 447,
      range_km: 5950,
      range_nm: 3210,
      service_ceiling_ft: 41000,
      fuel_efficiency: "2.8 L/100km per seat",
      takeoff_distance_m: 2180,
      landing_distance_m: 1600
    },
    dimensions: {
      length_m: 44.51,
      wingspan_m: 34.10,
      height_m: 11.76,
      wing_area_m2: 122.6
    },
    capacity: {
      typical_2_class: 185,
      max: 220,
      cargo_volume_m3: 51.7
    },
    engines: {
      types: ["CFM56-5B", "V2500"],
      thrust_per_engine_kn: 140,
      number_of_engines: 2
    },
    operational: {
      common_airlines: ["American Airlines", "Delta Air Lines", "United Airlines", "Turkish Airlines"],
      typical_routes: "Short to medium haul",
      etops_rating: 120
    },
    description: "The A321 is the largest member of the A320 family, offering increased capacity and range."
  },
  {
    id: "airbus-a321neo",
    name: "Airbus A321neo",
    manufacturer: "Airbus",
    type: "Narrow-body",
    category: "Short to medium haul",
    icao_code: "A21N",
    first_flight: "2016-02-09",
    entry_into_service: "2017-05-02",
    production_status: "In production",
    performance: {
      max_cruise_speed_kts: 447,
      range_km: 7200,
      range_nm: 3890,
      service_ceiling_ft: 41000,
      fuel_efficiency: "2.3 L/100km per seat",
      takeoff_distance_m: 2180,
      landing_distance_m: 1600
    },
    dimensions: {
      length_m: 44.51,
      wingspan_m: 35.80,
      height_m: 11.76,
      wing_area_m2: 122.6
    },
    capacity: {
      typical_2_class: 185,
      max: 244,
      cargo_volume_m3: 51.7
    },
    engines: {
      types: ["CFM LEAP-1A", "Pratt & Whitney PW1100G"],
      thrust_per_engine_kn: 147,
      number_of_engines: 2
    },
    operational: {
      common_airlines: ["American Airlines", "Delta Air Lines", "Wizz Air", "SAS"],
      typical_routes: "Short to medium haul",
      etops_rating: 120
    },
    description: "The A321neo offers extended range and capacity, making it ideal for transatlantic routes."
  },
  {
    id: "airbus-a330-200",
    name: "Airbus A330-200",
    manufacturer: "Airbus",
    type: "Wide-body",
    category: "Long haul",
    icao_code: "A332",
    first_flight: "1997-08-13",
    entry_into_service: "1998-05-05",
    production_status: "In production",
    performance: {
      max_cruise_speed_kts: 487,
      range_km: 13350,
      range_nm: 7210,
      service_ceiling_ft: 41000,
      fuel_efficiency: "3.1 L/100km per seat",
      takeoff_distance_m: 2800,
      landing_distance_m: 1900
    },
    dimensions: {
      length_m: 58.82,
      wingspan_m: 60.30,
      height_m: 17.39,
      wing_area_m2: 361.6
    },
    capacity: {
      typical_2_class: 247,
      max: 406,
      cargo_volume_m3: 136.0
    },
    engines: {
      types: ["Rolls-Royce Trent 772B", "Pratt & Whitney PW4168A", "GE CF6-80E1"],
      thrust_per_engine_kn: 311,
      number_of_engines: 2
    },
    operational: {
      common_airlines: ["Qatar Airways", "Turkish Airlines", "China Eastern", "KLM"],
      typical_routes: "Long haul",
      etops_rating: 180
    },
    description: "The A330-200 is a shortened, longer-range variant of the A330, popular for long-haul routes."
  },
  {
    id: "airbus-a330-900neo",
    name: "Airbus A330-900neo",
    manufacturer: "Airbus",
    type: "Wide-body",
    category: "Long haul",
    icao_code: "A339",
    first_flight: "2017-10-19",
    entry_into_service: "2018-12-15",
    production_status: "In production",
    performance: {
      max_cruise_speed_kts: 487,
      range_km: 13400,
      range_nm: 7235,
      service_ceiling_ft: 41000,
      fuel_efficiency: "2.8 L/100km per seat",
      takeoff_distance_m: 2800,
      landing_distance_m: 1900
    },
    dimensions: {
      length_m: 63.66,
      wingspan_m: 64.00,
      height_m: 16.79,
      wing_area_m2: 361.6
    },
    capacity: {
      typical_2_class: 260,
      max: 440,
      cargo_volume_m3: 139.0
    },
    engines: {
      types: ["Rolls-Royce Trent 7000"],
      thrust_per_engine_kn: 320,
      number_of_engines: 2
    },
    operational: {
      common_airlines: ["TAP Air Portugal", "Delta Air Lines", "Cebu Pacific", "Air Senegal"],
      typical_routes: "Long haul",
      etops_rating: 180
    },
    description: "The A330-900neo features new engines and aerodynamic improvements for 25% fuel savings."
  },
  {
    id: "airbus-a340-300",
    name: "Airbus A340-300",
    manufacturer: "Airbus",
    type: "Wide-body",
    category: "Long haul",
    icao_code: "A343",
    first_flight: "1991-10-25",
    entry_into_service: "1993-03-15",
    production_status: "Ended",
    performance: {
      max_cruise_speed_kts: 487,
      range_km: 12700,
      range_nm: 6855,
      service_ceiling_ft: 41000,
      fuel_efficiency: "3.5 L/100km per seat",
      takeoff_distance_m: 3000,
      landing_distance_m: 2000
    },
    dimensions: {
      length_m: 63.66,
      wingspan_m: 60.30,
      height_m: 16.84,
      wing_area_m2: 361.6
    },
    capacity: {
      typical_2_class: 295,
      max: 440,
      cargo_volume_m3: 162.8
    },
    engines: {
      types: ["CFM56-5C4"],
      thrust_per_engine_kn: 151,
      number_of_engines: 4
    },
    operational: {
      common_airlines: ["Lufthansa", "Swiss International Air Lines", "Virgin Atlantic"],
      typical_routes: "Long haul",
      etops_rating: 370
    },
    description: "The A340-300 was the first A340 variant, featuring four engines for long-haul operations."
  },
  {
    id: "airbus-a340-600",
    name: "Airbus A340-600",
    manufacturer: "Airbus",
    type: "Wide-body",
    category: "Long haul",
    icao_code: "A346",
    first_flight: "2001-04-23",
    entry_into_service: "2002-08-01",
    production_status: "Ended",
    performance: {
      max_cruise_speed_kts: 487,
      range_km: 14600,
      range_nm: 7889,
      service_ceiling_ft: 41000,
      fuel_efficiency: "3.8 L/100km per seat",
      takeoff_distance_m: 3100,
      landing_distance_m: 2100
    },
    dimensions: {
      length_m: 75.30,
      wingspan_m: 63.45,
      height_m: 17.22,
      wing_area_m2: 437.3
    },
    capacity: {
      typical_2_class: 380,
      max: 475,
      cargo_volume_m3: 204.0
    },
    engines: {
      types: ["Rolls-Royce Trent 556"],
      thrust_per_engine_kn: 247,
      number_of_engines: 4
    },
    operational: {
      common_airlines: ["Lufthansa", "Iberia", "Virgin Atlantic", "South African Airways"],
      typical_routes: "Ultra long haul",
      etops_rating: 370
    },
    description: "The A340-600 is the longest airliner ever built, offering exceptional capacity and range."
  },
  {
    id: "airbus-a350-900",
    name: "Airbus A350-900",
    manufacturer: "Airbus",
    type: "Wide-body",
    category: "Long haul",
    icao_code: "A359",
    first_flight: "2013-06-14",
    entry_into_service: "2015-01-15",
    production_status: "In production",
    performance: {
      max_cruise_speed_kts: 487,
      range_km: 15000,
      range_nm: 8099,
      service_ceiling_ft: 43000,
      fuel_efficiency: "2.5 L/100km per seat",
      takeoff_distance_m: 2900,
      landing_distance_m: 2000
    },
    dimensions: {
      length_m: 66.80,
      wingspan_m: 64.00,
      height_m: 17.05,
      wing_area_m2: 443.0
    },
    capacity: {
      typical_2_class: 325,
      max: 440,
      cargo_volume_m3: 172.0
    },
    engines: {
      types: ["Rolls-Royce Trent XWB-84"],
      thrust_per_engine_kn: 374,
      number_of_engines: 2
    },
    operational: {
      common_airlines: ["Singapore Airlines", "Qatar Airways", "Cathay Pacific", "Delta Air Lines"],
      typical_routes: "Long haul",
      etops_rating: 370
    },
    description: "The A350-900 is Airbus's flagship wide-body, featuring carbon-composite construction and advanced efficiency."
  },
  {
    id: "airbus-a350-1000",
    name: "Airbus A350-1000",
    manufacturer: "Airbus",
    type: "Wide-body",
    category: "Long haul",
    icao_code: "A35K",
    first_flight: "2016-11-24",
    entry_into_service: "2018-02-24",
    production_status: "In production",
    performance: {
      max_cruise_speed_kts: 487,
      range_km: 16100,
      range_nm: 8695,
      service_ceiling_ft: 43000,
      fuel_efficiency: "2.4 L/100km per seat",
      takeoff_distance_m: 3100,
      landing_distance_m: 2100
    },
    dimensions: {
      length_m: 73.79,
      wingspan_m: 64.00,
      height_m: 17.05,
      wing_area_m2: 443.0
    },
    capacity: {
      typical_2_class: 410,
      max: 480,
      cargo_volume_m3: 195.0
    },
    engines: {
      types: ["Rolls-Royce Trent XWB-97"],
      thrust_per_engine_kn: 431,
      number_of_engines: 2
    },
    operational: {
      common_airlines: ["Qatar Airways", "Cathay Pacific", "Singapore Airlines", "British Airways"],
      typical_routes: "Ultra long haul",
      etops_rating: 370
    },
    description: "The A350-1000 is the largest A350 variant, competing directly with the Boeing 777-9."
  },
  {
    id: "airbus-a380",
    name: "Airbus A380",
    manufacturer: "Airbus",
    type: "Wide-body",
    category: "Superjumbo",
    icao_code: "A388",
    first_flight: "2005-04-27",
    entry_into_service: "2007-10-25",
    production_status: "Ended",
    performance: {
      max_cruise_speed_kts: 487,
      range_km: 15200,
      range_nm: 8210,
      service_ceiling_ft: 43000,
      fuel_efficiency: "2.9 L/100km per seat",
      takeoff_distance_m: 2900,
      landing_distance_m: 2000
    },
    dimensions: {
      length_m: 72.72,
      wingspan_m: 79.75,
      height_m: 24.45,
      wing_area_m2: 845.0
    },
    capacity: {
      typical_2_class: 555,
      max: 853,
      cargo_volume_m3: 175.0
    },
    engines: {
      types: ["Rolls-Royce Trent 900", "Engine Alliance GP7000"],
      thrust_per_engine_kn: 374,
      number_of_engines: 4
    },
    operational: {
      common_airlines: ["Emirates", "Singapore Airlines", "Qantas", "Lufthansa"],
      typical_routes: "Ultra long haul",
      etops_rating: 180
    },
    description: "The A380 is the world's largest passenger airliner, featuring a full double-deck configuration."
  },
  {
    id: "boeing-737-700",
    name: "Boeing 737-700",
    manufacturer: "Boeing",
    type: "Narrow-body",
    category: "Short to medium haul",
    icao_code: "B737",
    first_flight: "1997-02-09",
    entry_into_service: "1998-12-17",
    production_status: "In production",
    performance: {
      max_cruise_speed_kts: 453,
      range_km: 6230,
      range_nm: 3362,
      service_ceiling_ft: 41000,
      fuel_efficiency: "2.8 L/100km per seat",
      takeoff_distance_m: 2000,
      landing_distance_m: 1500
    },
    dimensions: {
      length_m: 33.63,
      wingspan_m: 35.79,
      height_m: 12.55,
      wing_area_m2: 125.0
    },
    capacity: {
      typical_2_class: 126,
      max: 149,
      cargo_volume_m3: 27.0
    },
    engines: {
      types: ["CFM56-7B"],
      thrust_per_engine_kn: 121,
      number_of_engines: 2
    },
    operational: {
      common_airlines: ["Southwest Airlines", "United Airlines", "American Airlines"],
      typical_routes: "Short to medium haul",
      etops_rating: 120
    },
    description: "The 737-700 is a member of the Next Generation (NG) family, offering improved range and efficiency."
  },
  {
    id: "boeing-737-800",
    name: "Boeing 737-800",
    manufacturer: "Boeing",
    type: "Narrow-body",
    category: "Short to medium haul",
    icao_code: "B738",
    first_flight: "1997-07-31",
    entry_into_service: "1998-04-15",
    production_status: "In production",
    performance: {
      max_cruise_speed_kts: 453,
      range_km: 5765,
      range_nm: 3112,
      service_ceiling_ft: 41000,
      fuel_efficiency: "2.6 L/100km per seat",
      takeoff_distance_m: 2200,
      landing_distance_m: 1600
    },
    dimensions: {
      length_m: 39.47,
      wingspan_m: 35.79,
      height_m: 12.55,
      wing_area_m2: 125.0
    },
    capacity: {
      typical_2_class: 160,
      max: 189,
      cargo_volume_m3: 38.0
    },
    engines: {
      types: ["CFM56-7B"],
      thrust_per_engine_kn: 121,
      number_of_engines: 2
    },
    operational: {
      common_airlines: ["Southwest Airlines", "Ryanair", "Norwegian", "United Airlines"],
      typical_routes: "Short to medium haul",
      etops_rating: 120
    },
    description: "The 737-800 is the best-selling variant of the NG family, popular with low-cost carriers."
  },
  {
    id: "boeing-737-max-8",
    name: "Boeing 737 MAX 8",
    manufacturer: "Boeing",
    type: "Narrow-body",
    category: "Short to medium haul",
    icao_code: "B38M",
    first_flight: "2016-01-29",
    entry_into_service: "2017-05-22",
    production_status: "In production",
    performance: {
      max_cruise_speed_kts: 453,
      range_km: 6570,
      range_nm: 3549,
      service_ceiling_ft: 41000,
      fuel_efficiency: "2.3 L/100km per seat",
      takeoff_distance_m: 2200,
      landing_distance_m: 1600
    },
    dimensions: {
      length_m: 39.47,
      wingspan_m: 35.92,
      height_m: 12.55,
      wing_area_m2: 125.0
    },
    capacity: {
      typical_2_class: 162,
      max: 210,
      cargo_volume_m3: 38.0
    },
    engines: {
      types: ["CFM LEAP-1B"],
      thrust_per_engine_kn: 130,
      number_of_engines: 2
    },
    operational: {
      common_airlines: ["Southwest Airlines", "American Airlines", "United Airlines", "Ryanair"],
      typical_routes: "Short to medium haul",
      etops_rating: 120
    },
    description: "The 737 MAX 8 features new engines and aerodynamic improvements for 14% fuel savings."
  },
  {
    id: "boeing-747-8",
    name: "Boeing 747-8",
    manufacturer: "Boeing",
    type: "Wide-body",
    category: "Jumbo",
    icao_code: "B748",
    first_flight: "2010-02-08",
    entry_into_service: "2011-10-01",
    production_status: "In production",
    performance: {
      max_cruise_speed_kts: 488,
      range_km: 15000,
      range_nm: 8099,
      service_ceiling_ft: 43000,
      fuel_efficiency: "3.0 L/100km per seat",
      takeoff_distance_m: 3100,
      landing_distance_m: 2100
    },
    dimensions: {
      length_m: 76.30,
      wingspan_m: 68.40,
      height_m: 19.35,
      wing_area_m2: 554.0
    },
    capacity: {
      typical_2_class: 467,
      max: 605,
      cargo_volume_m3: 195.0
    },
    engines: {
      types: ["GE GEnx-2B67"],
      thrust_per_engine_kn: 298,
      number_of_engines: 4
    },
    operational: {
      common_airlines: ["Lufthansa", "Korean Air", "Cathay Pacific"],
      typical_routes: "Long haul",
      etops_rating: 180
    },
    description: "The 747-8 is the largest 747 variant, featuring a stretched fuselage and new engines."
  },
  {
    id: "boeing-757-200",
    name: "Boeing 757-200",
    manufacturer: "Boeing",
    type: "Narrow-body",
    category: "Medium haul",
    icao_code: "B752",
    first_flight: "1982-02-19",
    entry_into_service: "1983-01-01",
    production_status: "Ended",
    performance: {
      max_cruise_speed_kts: 453,
      range_km: 7222,
      range_nm: 3903,
      service_ceiling_ft: 42000,
      fuel_efficiency: "3.0 L/100km per seat",
      takeoff_distance_m: 2400,
      landing_distance_m: 1700
    },
    dimensions: {
      length_m: 47.32,
      wingspan_m: 38.05,
      height_m: 13.56,
      wing_area_m2: 185.3
    },
    capacity: {
      typical_2_class: 200,
      max: 239,
      cargo_volume_m3: 50.0
    },
    engines: {
      types: ["Rolls-Royce RB211", "Pratt & Whitney PW2000"],
      thrust_per_engine_kn: 193,
      number_of_engines: 2
    },
    operational: {
      common_airlines: ["Delta Air Lines", "United Airlines", "American Airlines"],
      typical_routes: "Medium to long haul",
      etops_rating: 180
    },
    description: "The 757-200 is known for its exceptional performance and hot-and-high capability."
  },
  {
    id: "boeing-767-300er",
    name: "Boeing 767-300ER",
    manufacturer: "Boeing",
    type: "Wide-body",
    category: "Long haul",
    icao_code: "B763",
    first_flight: "1986-01-30",
    entry_into_service: "1988-03-27",
    production_status: "In production",
    performance: {
      max_cruise_speed_kts: 453,
      range_km: 11065,
      range_nm: 5972,
      service_ceiling_ft: 43000,
      fuel_efficiency: "3.2 L/100km per seat",
      takeoff_distance_m: 2800,
      landing_distance_m: 1900
    },
    dimensions: {
      length_m: 54.90,
      wingspan_m: 47.57,
      height_m: 15.85,
      wing_area_m2: 283.3
    },
    capacity: {
      typical_2_class: 269,
      max: 351,
      cargo_volume_m3: 108.0
    },
    engines: {
      types: ["GE CF6-80C2", "Pratt & Whitney PW4000", "Rolls-Royce RB211"],
      thrust_per_engine_kn: 267,
      number_of_engines: 2
    },
    operational: {
      common_airlines: ["Delta Air Lines", "United Airlines", "American Airlines", "ANA"],
      typical_routes: "Long haul",
      etops_rating: 180
    },
    description: "The 767-300ER is an extended-range variant popular for transatlantic routes."
  },
  {
    id: "boeing-777-300er",
    name: "Boeing 777-300ER",
    manufacturer: "Boeing",
    type: "Wide-body",
    category: "Long haul",
    icao_code: "B77W",
    first_flight: "2002-10-08",
    entry_into_service: "2004-04-29",
    production_status: "In production",
    performance: {
      max_cruise_speed_kts: 488,
      range_km: 13650,
      range_nm: 7370,
      service_ceiling_ft: 43000,
      fuel_efficiency: "2.8 L/100km per seat",
      takeoff_distance_m: 3000,
      landing_distance_m: 2000
    },
    dimensions: {
      length_m: 73.90,
      wingspan_m: 64.80,
      height_m: 18.56,
      wing_area_m2: 436.8
    },
    capacity: {
      typical_2_class: 396,
      max: 550,
      cargo_volume_m3: 195.0
    },
    engines: {
      types: ["GE90-115B"],
      thrust_per_engine_kn: 512,
      number_of_engines: 2
    },
    operational: {
      common_airlines: ["Emirates", "Cathay Pacific", "United Airlines", "Qatar Airways"],
      typical_routes: "Long haul",
      etops_rating: 330
    },
    description: "The 777-300ER is the most successful 777 variant, featuring the world's most powerful jet engine."
  },
  {
    id: "boeing-777-9",
    name: "Boeing 777-9",
    manufacturer: "Boeing",
    type: "Wide-body",
    category: "Long haul",
    icao_code: "B779",
    first_flight: "2020-01-25",
    entry_into_service: "2025",
    production_status: "In development",
    performance: {
      max_cruise_speed_kts: 488,
      range_km: 13500,
      range_nm: 7286,
      service_ceiling_ft: 43000,
      fuel_efficiency: "2.5 L/100km per seat",
      takeoff_distance_m: 3100,
      landing_distance_m: 2100
    },
    dimensions: {
      length_m: 76.70,
      wingspan_m: 71.75,
      height_m: 18.56,
      wing_area_m2: 520.0
    },
    capacity: {
      typical_2_class: 426,
      max: 550,
      cargo_volume_m3: 210.0
    },
    engines: {
      types: ["GE9X"],
      thrust_per_engine_kn: 490,
      number_of_engines: 2
    },
    operational: {
      common_airlines: ["Emirates", "Qatar Airways", "Lufthansa", "Cathay Pacific"],
      typical_routes: "Long haul",
      etops_rating: 330
    },
    description: "The 777-9 is the next-generation 777X family, featuring folding wingtips and composite construction."
  },
  {
    id: "boeing-787-8",
    name: "Boeing 787-8 Dreamliner",
    manufacturer: "Boeing",
    type: "Wide-body",
    category: "Long haul",
    icao_code: "B788",
    first_flight: "2009-12-15",
    entry_into_service: "2011-10-26",
    production_status: "In production",
    performance: {
      max_cruise_speed_kts: 488,
      range_km: 13650,
      range_nm: 7370,
      service_ceiling_ft: 43000,
      fuel_efficiency: "2.5 L/100km per seat",
      takeoff_distance_m: 2800,
      landing_distance_m: 1900
    },
    dimensions: {
      length_m: 56.69,
      wingspan_m: 60.12,
      height_m: 16.90,
      wing_area_m2: 377.0
    },
    capacity: {
      typical_2_class: 248,
      max: 381,
      cargo_volume_m3: 137.0
    },
    engines: {
      types: ["GEnx-1B", "Trent 1000"],
      thrust_per_engine_kn: 284,
      number_of_engines: 2
    },
    operational: {
      common_airlines: ["ANA", "United Airlines", "American Airlines", "British Airways"],
      typical_routes: "Long haul",
      etops_rating: 330
    },
    description: "The 787-8 Dreamliner features composite construction for improved efficiency and passenger comfort."
  },
  {
    id: "boeing-787-9",
    name: "Boeing 787-9 Dreamliner",
    manufacturer: "Boeing",
    type: "Wide-body",
    category: "Long haul",
    icao_code: "B789",
    first_flight: "2013-09-17",
    entry_into_service: "2014-07-08",
    production_status: "In production",
    performance: {
      max_cruise_speed_kts: 488,
      range_km: 14140,
      range_nm: 7638,
      service_ceiling_ft: 43000,
      fuel_efficiency: "2.4 L/100km per seat",
      takeoff_distance_m: 2900,
      landing_distance_m: 2000
    },
    dimensions: {
      length_m: 62.81,
      wingspan_m: 60.12,
      height_m: 16.90,
      wing_area_m2: 377.0
    },
    capacity: {
      typical_2_class: 296,
      max: 424,
      cargo_volume_m3: 162.0
    },
    engines: {
      types: ["GEnx-1B", "Trent 1000"],
      thrust_per_engine_kn: 321,
      number_of_engines: 2
    },
    operational: {
      common_airlines: ["United Airlines", "American Airlines", "Qantas", "Air New Zealand"],
      typical_routes: "Long haul",
      etops_rating: 330
    },
    description: "The 787-9 is a stretched variant offering increased capacity and range."
  },
  {
    id: "embraer-e170",
    name: "Embraer E170",
    manufacturer: "Embraer",
    type: "Narrow-body",
    category: "Regional",
    icao_code: "E170",
    first_flight: "2002-02-19",
    entry_into_service: "2004-03-08",
    production_status: "In production",
    performance: {
      max_cruise_speed_kts: 448,
      range_km: 3334,
      range_nm: 1800,
      service_ceiling_ft: 41000,
      fuel_efficiency: "3.2 L/100km per seat",
      takeoff_distance_m: 1700,
      landing_distance_m: 1300
    },
    dimensions: {
      length_m: 29.90,
      wingspan_m: 28.45,
      height_m: 9.67,
      wing_area_m2: 76.0
    },
    capacity: {
      typical_2_class: 72,
      max: 80,
      cargo_volume_m3: 14.0
    },
    engines: {
      types: ["GE CF34-8E"],
      thrust_per_engine_kn: 62,
      number_of_engines: 2
    },
    operational: {
      common_airlines: ["Republic Airways", "LOT Polish Airlines", "Air Canada Express"],
      typical_routes: "Regional",
      etops_rating: 120
    },
    description: "The E170 is Embraer's first E-Jet, designed for regional operations with jet comfort."
  },
  {
    id: "embraer-e190",
    name: "Embraer E190",
    manufacturer: "Embraer",
    type: "Narrow-body",
    category: "Regional",
    icao_code: "E190",
    first_flight: "2004-03-12",
    entry_into_service: "2005-09-05",
    production_status: "In production",
    performance: {
      max_cruise_speed_kts: 448,
      range_km: 4536,
      range_nm: 2450,
      service_ceiling_ft: 41000,
      fuel_efficiency: "2.9 L/100km per seat",
      takeoff_distance_m: 1900,
      landing_distance_m: 1400
    },
    dimensions: {
      length_m: 36.24,
      wingspan_m: 28.45,
      height_m: 10.57,
      wing_area_m2: 76.0
    },
    capacity: {
      typical_2_class: 100,
      max: 114,
      cargo_volume_m3: 23.0
    },
    engines: {
      types: ["GE CF34-10E"],
      thrust_per_engine_kn: 82,
      number_of_engines: 2
    },
    operational: {
      common_airlines: ["JetBlue Airways", "KLM Cityhopper", "Air Canada Express"],
      typical_routes: "Regional",
      etops_rating: 120
    },
    description: "The E190 is the most popular E-Jet, offering mainline comfort on regional routes."
  },
  {
    id: "embraer-e190-e2",
    name: "Embraer E190-E2",
    manufacturer: "Embraer",
    type: "Narrow-body",
    category: "Regional",
    icao_code: "E29E",
    first_flight: "2016-05-23",
    entry_into_service: "2018-04-24",
    production_status: "In production",
    performance: {
      max_cruise_speed_kts: 448,
      range_km: 5155,
      range_nm: 2782,
      service_ceiling_ft: 41000,
      fuel_efficiency: "2.4 L/100km per seat",
      takeoff_distance_m: 1900,
      landing_distance_m: 1400
    },
    dimensions: {
      length_m: 36.24,
      wingspan_m: 33.72,
      height_m: 10.57,
      wing_area_m2: 92.0
    },
    capacity: {
      typical_2_class: 100,
      max: 114,
      cargo_volume_m3: 23.0
    },
    engines: {
      types: ["Pratt & Whitney PW1900G"],
      thrust_per_engine_kn: 85,
      number_of_engines: 2
    },
    operational: {
      common_airlines: ["Widerøe", "Helvetic Airways", "Azul Brazilian Airlines"],
      typical_routes: "Regional",
      etops_rating: 120
    },
    description: "The E190-E2 is the second-generation E-Jet with new engines and 17% fuel savings."
  },
  {
    id: "atr-72-600",
    name: "ATR 72-600",
    manufacturer: "ATR",
    type: "Turboprop",
    category: "Regional",
    icao_code: "AT72",
    first_flight: "2009-07-24",
    entry_into_service: "2011-12-02",
    production_status: "In production",
    performance: {
      max_cruise_speed_kts: 276,
      range_km: 1528,
      range_nm: 826,
      service_ceiling_ft: 25000,
      fuel_efficiency: "1.8 L/100km per seat",
      takeoff_distance_m: 1100,
      landing_distance_m: 900
    },
    dimensions: {
      length_m: 27.17,
      wingspan_m: 27.05,
      height_m: 7.65,
      wing_area_m2: 61.0
    },
    capacity: {
      typical_2_class: 70,
      max: 78,
      cargo_volume_m3: 12.0
    },
    engines: {
      types: ["Pratt & Whitney PW127M"],
      thrust_per_engine_kn: 182,
      number_of_engines: 2
    },
    operational: {
      common_airlines: ["Air New Zealand", "Finnair", "Malaysia Airlines"],
      typical_routes: "Short regional",
      etops_rating: 90
    },
    description: "The ATR 72-600 is a modern turboprop offering exceptional fuel efficiency on short routes."
  },
  {
    id: "comac-c919",
    name: "Comac C919",
    manufacturer: "COMAC",
    type: "Narrow-body",
    category: "Short to medium haul",
    icao_code: "C919",
    first_flight: "2017-05-05",
    entry_into_service: "2023-05-28",
    production_status: "In production",
    performance: {
      max_cruise_speed_kts: 453,
      range_km: 5555,
      range_nm: 3000,
      service_ceiling_ft: 39000,
      fuel_efficiency: "2.7 L/100km per seat",
      takeoff_distance_m: 2200,
      landing_distance_m: 1600
    },
    dimensions: {
      length_m: 38.90,
      wingspan_m: 35.80,
      height_m: 12.00,
      wing_area_m2: 125.0
    },
    capacity: {
      typical_2_class: 158,
      max: 192,
      cargo_volume_m3: 35.0
    },
    engines: {
      types: ["CFM LEAP-1C"],
      thrust_per_engine_kn: 122,
      number_of_engines: 2
    },
    operational: {
      common_airlines: ["China Eastern", "China Southern", "Air China"],
      typical_routes: "Short to medium haul",
      etops_rating: 120
    },
    description: "The C919 is China's first domestically produced narrow-body airliner, competing with the A320 and 737."
  }
];
