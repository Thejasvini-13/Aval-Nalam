"use client"

import type React from "react"
import { useState } from "react"
import { Smile, Frown, Meh } from "lucide-react"
import { Button } from "@/components/ui/button"

interface SymptomTrackerProps {
  date: Date
}

const SymptomTracker: React.FC<SymptomTrackerProps> = ({ date }) => {
  const [symptoms, setSymptoms] = useState({
    mood: "",
    flow: "",
    cramps: "",
    temperature: "",
    energy: "",
    sleep: "",
  })

  const updateSymptom = (symptom: string, value: string) => {
    setSymptoms((prev) => ({ ...prev, [symptom]: value }))
  }

  const moodOptions = [
    { value: "happy", icon: Smile, label: "Happy", color: "green" },
    { value: "neutral", icon: Meh, label: "Neutral", color: "yellow" },
    { value: "sad", icon: Frown, label: "Sad", color: "red" },
  ]

  const flowOptions = ["Light", "Medium", "Heavy"]
  const crampOptions = ["None", "Mild", "Moderate", "Severe"]
  const energyOptions = ["High", "Medium", "Low"]
  const sleepOptions = ["Excellent", "Good", "Fair", "Poor"]

  return (
    <div className="space-y-6">
      {/* Mood Tracker */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">Mood</label>
        <div className="flex space-x-3">
          {moodOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => updateSymptom("mood", option.value)}
              className={`p-3 rounded-xl border-2 transition-all ${
                symptoms.mood === option.value
                  ? `border-${option.color}-500 bg-${option.color}-50`
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <option.icon
                className={`w-6 h-6 ${symptoms.mood === option.value ? `text-${option.color}-600` : "text-gray-400"}`}
              />
            </button>
          ))}
        </div>
      </div>

      {/* Flow Intensity */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">Flow Intensity</label>
        <div className="grid grid-cols-3 gap-2">
          {flowOptions.map((option) => (
            <Button
              key={option}
              onClick={() => updateSymptom("flow", option)}
              variant={symptoms.flow === option ? "default" : "outline"}
              size="sm"
              className="w-full"
            >
              {option}
            </Button>
          ))}
        </div>
      </div>

      {/* Cramps */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">Cramps</label>
        <div className="grid grid-cols-2 gap-2">
          {crampOptions.map((option) => (
            <Button
              key={option}
              onClick={() => updateSymptom("cramps", option)}
              variant={symptoms.cramps === option ? "default" : "outline"}
              size="sm"
              className="w-full"
            >
              {option}
            </Button>
          ))}
        </div>
      </div>

      {/* Energy Level */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">Energy Level</label>
        <div className="grid grid-cols-3 gap-2">
          {energyOptions.map((option) => (
            <Button
              key={option}
              onClick={() => updateSymptom("energy", option)}
              variant={symptoms.energy === option ? "default" : "outline"}
              size="sm"
              className="w-full"
            >
              {option}
            </Button>
          ))}
        </div>
      </div>

      <Button className="w-full" size="lg">
        Save Symptoms
      </Button>
    </div>
  )
}

export default SymptomTracker
