import React, { useState } from 'react';
import { Calendar, Droplets, Thermometer, Smile, Frown, Heart } from 'lucide-react';
import CycleCalendar from '../components/CycleCalendar';
import SymptomTracker from '../components/SymptomTracker';
import CycleInsights from '../components/CycleInsights';

const MenstrualHealth: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-rose-400 to-pink-500 rounded-2xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">Menstrual Health Tracking</h1>
        <p className="text-rose-100">Monitor your cycle and understand your body better</p>
      </div>

      {/* Current Cycle Status */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <Calendar className="w-8 h-8 text-rose-500" />
            <span className="text-2xl font-bold text-gray-800">Day 24</span>
          </div>
          <h3 className="font-semibold text-gray-800">Current Cycle Day</h3>
          <p className="text-gray-500 text-sm">Luteal phase</p>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <Droplets className="w-8 h-8 text-blue-500" />
            <span className="text-2xl font-bold text-gray-800">4 days</span>
          </div>
          <h3 className="font-semibold text-gray-800">Next Period</h3>
          <p className="text-gray-500 text-sm">March 15, 2024</p>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <Heart className="w-8 h-8 text-green-500" />
            <span className="text-2xl font-bold text-gray-800">28 days</span>
          </div>
          <h3 className="font-semibold text-gray-800">Average Cycle</h3>
          <p className="text-gray-500 text-sm">Regular pattern</p>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Cycle Calendar */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">Cycle Calendar</h2>
          <CycleCalendar selectedDate={selectedDate} onDateSelect={setSelectedDate} />
        </div>

        {/* Symptom Tracker */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">Today's Symptoms</h2>
          <SymptomTracker date={selectedDate} />
        </div>
      </div>

      {/* Cycle Insights */}
      <CycleInsights />

      {/* Health Tips */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">Menstrual Health Tips</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-4 bg-rose-50 rounded-xl">
            <h3 className="font-semibold text-rose-800 mb-2">PCOS Awareness</h3>
            <p className="text-rose-700 text-sm">Learn about irregular cycles and hormonal balance. Consult your doctor if you experience persistent irregularities.</p>
          </div>
          <div className="p-4 bg-blue-50 rounded-xl">
            <h3 className="font-semibold text-blue-800 mb-2">Pain Management</h3>
            <p className="text-blue-700 text-sm">Try heat therapy, gentle exercise, and proper hydration to manage menstrual cramps naturally.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MenstrualHealth;
