import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import HelpFAB from './components/HelpFAB'
import ScrollToTop from './components/ScrollToTop'
import LandingPage from './pages/LandingPage'
import PlanArrival from './pages/PlanArrival'
import ArrivalPlanResult from './pages/ArrivalPlanResult'
import TransportGuide from './pages/TransportGuide'
import EmergencyHelp from './pages/EmergencyHelp'
import About from './pages/About'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <ScrollToTop />
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/plan" element={<PlanArrival />} />
          <Route path="/plan/result" element={<ArrivalPlanResult />} />
          <Route path="/transport" element={<TransportGuide />} />
          <Route path="/help" element={<EmergencyHelp />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <HelpFAB />
    </div>
  )
}
