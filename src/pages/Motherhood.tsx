import type React from "react"
import { Baby, Heart, Moon, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

const Motherhood: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-400 to-blue-500 rounded-2xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">Motherhood Support Hub</h1>
        <p className="text-green-100">Your companion through the beautiful journey of motherhood</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <Baby className="w-8 h-8 text-blue-500" />
            <span className="text-2xl font-bold text-gray-800">3 months</span>
          </div>
          <h3 className="font-semibold text-gray-800">Baby's Age</h3>
          <p className="text-gray-500 text-sm">Growing beautifully</p>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <Heart className="w-8 h-8 text-rose-500" />
            <span className="text-2xl font-bold text-gray-800">8 times</span>
          </div>
          <h3 className="font-semibold text-gray-800">Daily Feedings</h3>
          <p className="text-gray-500 text-sm">Last feeding: 1 hour ago</p>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <Moon className="w-8 h-8 text-purple-500" />
            <span className="text-2xl font-bold text-gray-800">6 hours</span>
          </div>
          <h3 className="font-semibold text-gray-800">Sleep Last Night</h3>
          <p className="text-gray-500 text-sm">Above average!</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Breastfeeding Support */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center">
            <Heart className="w-6 h-6 mr-2 text-rose-500" />
            Breastfeeding Support
          </h2>
          <div className="space-y-4">
            <div className="p-4 bg-rose-50 rounded-lg">
              <h3 className="font-medium text-rose-800 mb-2">Today's Tips</h3>
              <ul className="text-rose-700 text-sm space-y-1">
                <li>• Stay hydrated - drink water before each feeding</li>
                <li>• Try different positions if baby seems fussy</li>
                <li>• Trust your supply - your body knows what to do</li>
              </ul>
            </div>

            <div className="p-4 bg-blue-50 rounded-lg">
              <h3 className="font-medium text-blue-800 mb-2">Nutrition for Nursing Moms</h3>
              <p className="text-blue-700 text-sm">
                Add 300-500 extra calories daily. Focus on protein, healthy fats, and plenty of vegetables.
              </p>
            </div>

            <Button size="lg" className="w-full">
              Log Feeding Session
            </Button>
          </div>
        </div>

        {/* Mental Health Resources */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center">
            <Heart className="w-6 h-6 mr-2 text-green-500" />
            Mental Health & Wellness
          </h2>
          <div className="space-y-4">
            <div className="p-4 bg-green-50 rounded-lg">
              <h3 className="font-medium text-green-800 mb-2">Daily Check-in</h3>
              <p className="text-green-700 text-sm mb-3">How are you feeling today?</p>
              <div className="flex space-x-2">
                <Button variant="default" size="sm">
                  Great
                </Button>
                <Button variant="secondary" size="sm">
                  Okay
                </Button>
                <Button variant="destructive" size="sm">
                  Struggling
                </Button>
              </div>
            </div>

            <div className="p-4 bg-purple-50 rounded-lg">
              <h3 className="font-medium text-purple-800 mb-2">Postpartum Depression Awareness</h3>
              <p className="text-purple-700 text-sm mb-2">
                It's normal to have ups and downs. Watch for persistent symptoms:
              </p>
              <ul className="text-purple-700 text-xs space-y-1">
                <li>• Persistent sadness or anxiety</li>
                <li>• Loss of interest in activities</li>
                <li>• Difficulty bonding with baby</li>
              </ul>
            </div>

            <Button size="lg" className="w-full">
              Connect with Support
            </Button>
          </div>
        </div>
      </div>

      {/* Sleep Tracking */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center">
          <Moon className="w-6 h-6 mr-2 text-blue-500" />
          Sleep Tracking
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-medium text-gray-800 mb-4">Your Sleep Pattern</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                <span className="text-blue-800 text-sm">Last Night</span>
                <span className="font-medium text-blue-900">6 hours</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-700 text-sm">Weekly Average</span>
                <span className="font-medium text-gray-800">5.5 hours</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                <span className="text-green-800 text-sm">Quality Score</span>
                <span className="font-medium text-green-900">Good</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-medium text-gray-800 mb-4">Baby's Sleep Pattern</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                <span className="text-purple-800 text-sm">Last Night</span>
                <span className="font-medium text-purple-900">8 hours total</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-700 text-sm">Longest Stretch</span>
                <span className="font-medium text-gray-800">3 hours</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                <span className="text-blue-800 text-sm">Naps Today</span>
                <span className="font-medium text-blue-900">3 naps</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Community Forum */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center">
          <MessageCircle className="w-6 h-6 mr-2 text-green-500" />
          Community Discussions
        </h2>
        <div className="space-y-4">
          <div className="p-4 border border-gray-200 rounded-lg hover:border-green-300 transition-colors cursor-pointer">
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-green-600 font-medium text-sm">AM</span>
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-gray-800">Tips for managing sleep deprivation?</h4>
                <p className="text-gray-600 text-sm mt-1">
                  Any advice for new moms struggling with exhaustion? My baby is 2 months old...
                </p>
                <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                  <span>23 replies</span>
                  <span>2 hours ago</span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 border border-gray-200 rounded-lg hover:border-green-300 transition-colors cursor-pointer">
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-blue-600 font-medium text-sm">JD</span>
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-gray-800">Breastfeeding in public - confidence tips</h4>
                <p className="text-gray-600 text-sm mt-1">
                  Looking for advice on feeling more comfortable nursing when out and about...
                </p>
                <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                  <span>15 replies</span>
                  <span>5 hours ago</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <Button size="lg" className="w-full">
          Join the Discussion
        </Button>
      </div>
    </div>
  )
}

export default Motherhood
