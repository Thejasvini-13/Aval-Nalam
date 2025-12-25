import React from 'react';
import { Calendar, Heart, TrendingUp, Baby, Shield, BookOpen } from 'lucide-react';
import StatsCard from '../components/StatsCard';
import QuickActions from '../components/QuickActions';
import HealthInsights from '../components/HealthInsights';

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-rose-500 to-blue-500 rounded-2xl p-8 text-white">
        <h2 className="text-3xl font-bold mb-2">Welcome back, Sarah!</h2>
        <p className="text-rose-100 text-lg">Your health journey continues today</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatsCard
          icon={Calendar}
          title="Next Period"
          value="4 days"
          subtitle="March 15, 2024"
          color="rose"
        />
        <StatsCard
          icon={Heart}
          title="Cycle Day"
          value="Day 24"
          subtitle="28-day cycle"
          color="blue"
        />
        <StatsCard
          icon={TrendingUp}
          title="Health Score"
          value="85%"
          subtitle="Excellent progress"
          color="green"
        />
      </div>

      {/* Quick Actions */}
      <QuickActions />

      {/* Health Insights */}
      <HealthInsights />

      {/* Recent Activity */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Recent Activity</h3>
        <div className="space-y-4">
          {[
            { icon: Calendar, text: 'Logged period symptoms', time: '2 hours ago', color: 'rose' },
            { icon: Baby, text: 'Read pregnancy nutrition guide', time: '1 day ago', color: 'blue' },
            { icon: Shield, text: 'Updated vaccination record', time: '3 days ago', color: 'green' },
            { icon: BookOpen, text: 'Completed contraception quiz', time: '1 week ago', color: 'purple' },
          ].map((activity, index) => (
            <div key={index} className="flex items-center space-x-4 p-3 hover:bg-gray-50 rounded-lg transition-colors">
              <div className={`p-2 rounded-full bg-${activity.color}-100`}>
                <activity.icon className={`w-4 h-4 text-${activity.color}-600`} />
              </div>
              <div className="flex-1">
                <p className="text-gray-800 font-medium">{activity.text}</p>
                <p className="text-gray-500 text-sm">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
