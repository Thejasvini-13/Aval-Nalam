"use client"

import type React from "react"
import { Button } from "@/components/ui/button"

interface CycleCalendarProps {
  selectedDate: Date
  onDateSelect: (date: Date) => void
}

const CycleCalendar: React.FC<CycleCalendarProps> = ({ selectedDate, onDateSelect }) => {
  const today = new Date()
  const currentMonth = today.getMonth()
  const currentYear = today.getFullYear()

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate()
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay()

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ]

  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

  const periodDays = [12, 13, 14, 15, 16] // Example period days
  const fertileWindow = [20, 21, 22, 23, 24] // Example fertile window

  const getDayType = (day: number) => {
    if (periodDays.includes(day)) return "period"
    if (fertileWindow.includes(day)) return "fertile"
    return "normal"
  }

  const getDayStyles = (day: number, dayType: string) => {
    const isToday = day === today.getDate()
    const isSelected = day === selectedDate.getDate()

    let baseClasses =
      "w-10 h-10 flex items-center justify-center rounded-full text-sm font-medium cursor-pointer transition-all hover:scale-110"

    if (isSelected) {
      baseClasses += " ring-2 ring-rose-300"
    }

    if (isToday) {
      baseClasses += " ring-2 ring-blue-300"
    }

    switch (dayType) {
      case "period":
        return baseClasses + " bg-rose-500 text-white"
      case "fertile":
        return baseClasses + " bg-green-200 text-green-800"
      default:
        return baseClasses + " hover:bg-gray-100 text-gray-700"
    }
  }

  const days = []

  // Empty cells for days before the first day of the month
  for (let i = 0; i < firstDayOfMonth; i++) {
    days.push(<div key={`empty-${i}`} className="w-10 h-10" />)
  }

  // Days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    const dayType = getDayType(day)
    days.push(
      <Button
        key={day}
        onClick={() => onDateSelect(new Date(currentYear, currentMonth, day))}
        variant="ghost"
        size="sm"
        className={getDayStyles(day, dayType)}
      >
        {day}
      </Button>,
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-800">
          {monthNames[currentMonth]} {currentYear}
        </h3>
      </div>

      <div className="grid grid-cols-7 gap-1 mb-2">
        {dayNames.map((day) => (
          <div key={day} className="text-center text-xs font-medium text-gray-500 p-2">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">{days}</div>

      <div className="flex items-center justify-center space-x-6 mt-6 text-sm">
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-rose-500 rounded-full" />
          <span className="text-gray-600">Period</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-green-200 rounded-full" />
          <span className="text-gray-600">Fertile window</span>
        </div>
      </div>
    </div>
  )
}

export default CycleCalendar
