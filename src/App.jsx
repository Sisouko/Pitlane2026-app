import { BrowserRouter, Route, Routes } from "react-router-dom"
import Navbar from "./components/Navbar"
import HomePage from "./pages/HomePage"
import CalendrierPage from "./pages/CalendrierPage"
import RaceDetailPage from "./pages/RaceDetailPage"
import MonGaragePage from "./pages/MonGaragePage"
import MaSaisonPage from "./pages/MaSaisonPage"

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/calendrier" element={<CalendrierPage />} />
          <Route path="/calendrier/:raceId" element={<RaceDetailPage />} />
          <Route path="/mongarage" element={<MonGaragePage />} />
          <Route path="/masaison" element={<MaSaisonPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
