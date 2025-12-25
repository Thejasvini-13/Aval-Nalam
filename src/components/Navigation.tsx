"use client"

import React from "react"
import { Link, useLocation } from "react-router-dom"
import { Home, Calendar, Heart, Baby, BookOpen, Shield, User, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const Navigation: React.FC = () => {
  const location = useLocation()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false)

  const navItems = [
    { path: "/", icon: Home, label: "Dashboard" },
    { path: "/menstrual", icon: Calendar, label: "Menstrual Health" },
    { path: "/pregnancy", icon: Heart, label: "Pregnancy Care" },
    { path: "/motherhood", icon: Baby, label: "Motherhood" },
    { path: "/education", icon: BookOpen, label: "Sex Education" },
    { path: "/vaccination", icon: Shield, label: "Vaccination" },
    { path: "/profile", icon: User, label: "Profile" },
  ]

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen)

  return (
    <>
      <Button
        variant="outline"
        size="icon"
        onClick={toggleMobileMenu}
        className="lg:hidden fixed top-4 left-4 z-50 rounded-full bg-transparent"
      >
        {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </Button>

      {/* Navigation sidebar */}
      <nav
        className={`
        fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 bg-white shadow-lg transform transition-transform duration-300 z-30
        ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0
      `}
      >
        <div className="p-4 space-y-2">
          {navItems.map(({ path, icon: Icon, label }) => (
            <Link
              key={path}
              to={path}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`
                flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200
                ${
                  location.pathname === path
                    ? "bg-gradient-to-r from-rose-500 to-blue-500 text-white shadow-md"
                    : "text-gray-700 hover:bg-rose-50 hover:text-rose-600"
                }
              `}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{label}</span>
            </Link>
          ))}
        </div>
      </nav>

      {/* Mobile overlay */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-20"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </>
  )
}

export default Navigation
