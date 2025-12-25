import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import { AuthProvider } from "./context/AuthContext"
import Layout from "./components/Layout"
import ProtectedRoute from "./components/ProtectedRoute"
import Login from "./pages/Login"
import SignUp from "./pages/SignUp"
import Dashboard from "./pages/Dashboard"
import MenstrualHealth from "./pages/MenstrualHealth"
import PregnancyCare from "./pages/PregnancyCare"
import Motherhood from "./pages/Motherhood"
import SexEducation from "./pages/SexEducation"
import VaccinationTracker from "./pages/VaccinationTracker"
import Profile from "./pages/Profile"

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />

          <Route
            path="/*"
            element={
              <ProtectedRoute
                element={
                  <Layout>
                    <Routes>
                      <Route path="/" element={<Dashboard />} />
                      <Route path="/menstrual" element={<MenstrualHealth />} />
                      <Route path="/pregnancy" element={<PregnancyCare />} />
                      <Route path="/motherhood" element={<Motherhood />} />
                      <Route path="/education" element={<SexEducation />} />
                      <Route path="/vaccination" element={<VaccinationTracker />} />
                      <Route path="/profile" element={<Profile />} />
                    </Routes>
                  </Layout>
                }
              />
            }
          />
        </Routes>
      </AuthProvider>
    </Router>
  )
}

export default App
