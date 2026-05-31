# Aerodex - Commercial Aircraft Encyclopedia

A comprehensive web-based application for exploring commercial aircraft technical specifications with live flight tracking integration via Flightradar24.

## Features

- **Comprehensive Aircraft Database**: Detailed specifications for 30+ commercial aircraft models
- **Live Flight Tracking**: Direct integration with Flightradar24 for real-time aircraft tracking
- **Advanced Search & Filtering**: Search by name, ICAO code, or manufacturer with multiple filters
- **Side-by-Side Comparison**: Compare technical specifications between any two aircraft
- **Responsive Design**: Optimized for both desktop and mobile devices
- **Aviation-Inspired UI**: Dark theme with sky/blue accents for a professional aviation experience

## Aircraft Database Includes

**Airbus Family:**
- A318, A319, A320, A320neo, A321, A321neo
- A330-200, A330-900neo
- A340-300, A340-600
- A350-900, A350-1000
- A380

**Boeing Family:**
- 737-700, 737-800, 737 MAX 8
- 747-8
- 757-200
- 767-300ER
- 777-300ER, 777-9
- 787-8, 787-9 Dreamliner

**Regional Aircraft:**
- Embraer E170, E190, E190-E2
- ATR 72-600
- COMAC C919

## Technical Specifications Per Aircraft

- General Information (manufacturer, first flight, entry into service, production status)
- Performance (cruise speed, range, service ceiling, fuel efficiency, takeoff/landing distance)
- Dimensions (length, wingspan, height, wing area)
- Capacity (passenger configurations, cargo volume)
- Engines (types, thrust, quantity)
- Operational Data (common airlines, typical routes, ETOPS rating)

## Installation

### Prerequisites
- Node.js (LTS version recommended)

### Setup Instructions

1. **Navigate to the project directory:**
   ```bash
   cd C:\Users\Yuki\Desktop\Yuki\Coding\AeroDex
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   The application will automatically open at `http://localhost:3000`

## Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
aerodex/
├── src/
│   ├── components/
│   │   └── Layout.jsx          # Main layout with navigation
│   ├── pages/
│   │   ├── Home.jsx            # Landing page
│   │   ├── AircraftList.jsx    # Aircraft listing with search/filters
│   │   ├── AircraftDetail.jsx  # Individual aircraft specifications
│   │   └── Compare.jsx         # Side-by-side comparison
│   ├── data/
│   │   └── aircraftDatabase.js # Comprehensive aircraft data
│   ├── lib/
│   │   └── utils.js            # Utility functions
│   ├── App.jsx                 # Main application with routing
│   ├── main.jsx                # React entry point
│   └── index.css               # Global styles with Tailwind
├── index.html                  # HTML template
├── package.json                # Dependencies
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # Tailwind CSS configuration
└── postcss.config.js           # PostCSS configuration
```

## Technologies Used

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library
- **clsx & tailwind-merge** - Utility functions for className management

## Flight Tracking Integration

The application integrates with Flightradar24 through deep links. Each aircraft page includes:
- Direct link to Flightradar24 filtered by ICAO aircraft type code
- Real-time tracking of aircraft positions
- Route information and operational data

## Future Enhancements

Potential features for future versions:
- Most flown aircraft dashboard
- Popular routes per aircraft type
- Airline fleet breakdown
- Historical timeline of aircraft variants
- Embedded map views (pending API access)

## License

This project is for educational and informational purposes.

## Credits

Flight tracking data provided by Flightradar24.
Aircraft specifications compiled from publicly available aviation databases.
