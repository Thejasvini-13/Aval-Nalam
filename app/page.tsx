"use client"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Layout from "@/src/components/Layout"
import Dashboard from "@/src/pages/Dashboard"
import MenstrualHealth from "@/src/pages/MenstrualHealth"
import PregnancyCare from "@/src/pages/PregnancyCare"
import Motherhood from "@/src/pages/Motherhood"
import SexEducation from "@/src/pages/SexEducation"
import VaccinationTracker from "@/src/pages/VaccinationTracker"
import Profile from "@/src/pages/Profile"

export default function Home() {
  return (
    <Router>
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
    </Router>
  )
}
