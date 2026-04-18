import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import About from './components/About/About';
import Features from './components/Features/Features';
import FAQ from './components/FAQ/FAQ';
import Footer from './components/Footer/Footer';
import Signup from './components/Signup/Signup';
import Login from './components/Login/Login';
import DashboardLayout from './components/Dashboard/DashboardLayout';
import Overview from './components/Dashboard/Overview';
import Scanner from './components/Dashboard/Scanner';
import History from './components/Dashboard/History';
import Lab from './components/Dashboard/Lab';
import Settings from './components/Dashboard/Settings';

// --- MAIN LANDING PAGE WRAPPER ---
const LandingPage = () => (
  <div className="min-h-screen bg-white font-sans antialiased">
    <Header />
    <About />
    <Features />
    <FAQ />
    <Footer />
  </div>
);

function App() {
  return (
    <Router>
      <Routes>
        {/* Landing Page Route */}
        <Route path="/" element={<LandingPage />} />

        {/* Signup Page Route */}
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<DashboardLayout><Overview /></DashboardLayout>} />
        <Route path="/dashboard/scanner" element={<DashboardLayout><Scanner /></DashboardLayout>} />
        <Route path="/dashboard/history" element={<DashboardLayout><History /></DashboardLayout>} />
        <Route path="/dashboard/lab" element={<DashboardLayout><Lab /></DashboardLayout>} />
        <Route path="/dashboard/settings" element={<DashboardLayout><Settings /></DashboardLayout>} />
      </Routes>
    </Router>
  );
}

export default App;