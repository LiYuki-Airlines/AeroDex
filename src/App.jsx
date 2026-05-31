// i love boeing but airbus is better, theyre cute
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import AircraftList from './pages/AircraftList'
import AircraftDetail from './pages/AircraftDetail'
import Compare from './pages/Compare'

function App() {
  const kaboom = true
  if (kaboom) {
    return (
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/aircraft" element={<AircraftList />} />
            <Route path="/aircraft/:id" element={<AircraftDetail />} />
            <Route path="/compare" element={<Compare />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    )
  }
}

export default App
