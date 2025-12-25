"use client"

import type React from "react"
import { Bell, Search, User, LogOut } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { useAuth } from "../context/AuthContext"

const Header: React.FC = () => {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    try {
      await signOut()
      navigate("/login")
    } catch (error) {
      console.error("Logout error:", error)
    }
  }

  return (
    <header className="bg-white shadow-sm border-b border-rose-100 sticky top-0 z-40">
      <div className="px-4 lg:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-rose-500 to-blue-500 bg-clip-text text-transparent">
            WellWoman
          </h1>
        </div>

        <div className="hidden md:flex items-center space-x-4 flex-1 max-w-md mx-8">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search health topics..."
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-full focus:ring-2 focus:ring-rose-300 focus:border-transparent"
            />
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="w-6 h-6 text-gray-600" />
            <span className="absolute -top-1 -right-1 bg-rose-500 text-white rounded-full w-4 h-4 text-xs flex items-center justify-center">
              3
            </span>
          </Button>

          <div className="flex items-center space-x-2 pl-4 border-l border-gray-200">
            <Button variant="ghost" size="icon">
              <User className="w-6 h-6 text-gray-600" />
            </Button>
            <div className="hidden sm:flex flex-col items-end">
              <p className="text-sm font-medium text-gray-800 truncate max-w-[150px]">{user?.email || "User"}</p>
              <Button
                onClick={handleLogout}
                variant="ghost"
                size="sm"
                className="h-auto p-0 text-xs text-rose-600 hover:text-rose-700"
              >
                <LogOut className="w-3 h-3 mr-1" />
                Logout
              </Button>
            </div>
            {/* Mobile logout button */}
            <Button onClick={handleLogout} variant="ghost" size="icon" className="sm:hidden">
              <LogOut className="w-6 h-6 text-gray-600" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
