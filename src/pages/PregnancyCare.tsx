import type React from "react"
import { Baby, Calendar, Heart, AlertCircle, Book, Utensils } from "lucide-react"
import { Button } from "@/components/ui/button"

const PregnancyCare: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-400 to-purple-500 rounded-2xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">Pregnancy Care Dashboard</h1>
        <p className="text-blue-100">Supporting you through your beautiful journey</p>
      </div>

      {/* Pregnancy Progress */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-800">Pregnancy Progress</h2>
          <span className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">Second Trimester</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-3">
              <Baby className="w-8 h-8 text-white" />
            </div>
            <h3 className="font-semibold text-gray-800">Week 18</h3>
            <p className="text-gray-500 text-sm">Baby is the size of a bell pepper</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-3">
              <Heart className="w-8 h-8 text-white" />
            </div>
            <h3 className="font-semibold text-gray-800">22 weeks to go</h3>
            <p className="text-gray-500 text-sm">Estimated due date: July 15</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-rose-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-3">
              <Calendar className="w-8 h-8 text-white" />
            </div>
            <h3 className="font-semibold text-gray-800">Next Appointment</h3>
            <p className="text-gray-500 text-sm">March 20, 2:00 PM</p>
          </div>
        </div>

        <div className="w-full bg-gray-200 rounded-full h-3">
          <div className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full" style={{ width: "45%" }}></div>
        </div>
        <p className="text-center text-gray-500 text-sm mt-2">45% Complete</p>
      </div>

      {/* Weekly Guidelines */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <Book className="w-5 h-5 mr-2 text-blue-500" />
            This Week's Guidelines
          </h3>
          <div className="space-y-4">
            <div className="p-4 bg-blue-50 rounded-lg">
              <h4 className="font-medium text-blue-800 mb-1">Baby Development</h4>
              <p className="text-blue-700 text-sm">
                Your baby's hearing is developing. They can now hear your heartbeat and voice!
              </p>
            </div>
            <div className="p-4 bg-green-50 rounded-lg">
              <h4 className="font-medium text-green-800 mb-1">Your Body</h4>
              <p className="text-green-700 text-sm">
                You might start feeling your baby's movements more distinctly now.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <Utensils className="w-5 h-5 mr-2 text-green-500" />
            Nutrition & Exercise
          </h3>
          <div className="space-y-4">
            <div className="p-4 bg-green-50 rounded-lg">
              <h4 className="font-medium text-green-800 mb-2">Today's Nutrition Goal</h4>
              <ul className="text-green-700 text-sm space-y-1">
                <li>• 3 servings of calcium-rich foods</li>
                <li>• 2 cups of leafy greens</li>
                <li>• Prenatal vitamin with DHA</li>
              </ul>
            </div>
            <div className="p-4 bg-blue-50 rounded-lg">
              <h4 className="font-medium text-blue-800 mb-2">Safe Exercises</h4>
              <ul className="text-blue-700 text-sm space-y-1">
                <li>• 30-minute walk</li>
                <li>• Prenatal yoga</li>
                <li>• Swimming (if comfortable)</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Appointments & Reminders */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Upcoming Appointments</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <Calendar className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h4 className="font-medium text-gray-800">Dr. Smith - Routine Checkup</h4>
                <p className="text-gray-500 text-sm">March 20, 2024 at 2:00 PM</p>
              </div>
            </div>
            <Button variant="default" size="sm">
              Reschedule
            </Button>
          </div>

          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <Heart className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <h4 className="font-medium text-gray-800">Ultrasound Appointment</h4>
                <p className="text-gray-500 text-sm">April 5, 2024 at 10:00 AM</p>
              </div>
            </div>
            <Button variant="default" size="sm">
              Details
            </Button>
          </div>
        </div>
      </div>

      {/* Emergency Information */}
      <div className="bg-red-50 border border-red-200 rounded-2xl p-6">
        <div className="flex items-center mb-4">
          <AlertCircle className="w-6 h-6 text-red-600 mr-2" />
          <h3 className="text-lg font-semibold text-red-800">When to Call Your Doctor</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <ul className="text-red-700 text-sm space-y-2">
            <li>• Severe abdominal pain</li>
            <li>• Heavy bleeding</li>
            <li>• Severe headaches</li>
            <li>• Vision changes</li>
          </ul>
          <ul className="text-red-700 text-sm space-y-2">
            <li>• Persistent vomiting</li>
            <li>• Signs of preeclampsia</li>
            <li>• Decreased fetal movement</li>
            <li>• High fever</li>
          </ul>
        </div>
        <div className="mt-4 p-4 bg-red-100 rounded-lg">
          <p className="text-red-800 font-medium">Emergency Hotline: (555) 123-4567</p>
        </div>
      </div>
    </div>
  )
}

export default PregnancyCare
