import React from 'react';
import { TrendingUp, AlertCircle, CheckCircle } from 'lucide-react';

const HealthInsights: React.FC = () => {
  const insights = [
    {
      type: 'positive',
      icon: CheckCircle,
      title: 'Great Progress!',
      message: 'Your cycle has been regular for the past 3 months.',
      color: 'green'
    },
    {
      type: 'info',
      icon: TrendingUp,
      title: 'Health Trend',
      message: 'Your sleep quality has improved by 15% this month.',
      color: 'blue'
    },
    {
      type: 'warning',
      icon: AlertCircle,
      title: 'Reminder',
      message: 'Don\'t forget your iron supplement today.',
      color: 'amber'
    }
  ];

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <h3 className="text-xl font-semibold text-gray-800 mb-6">Health Insights</h3>
      <div className="space-y-4">
        {insights.map((insight, index) => (
          <div key={index} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-xl">
            <div className={`p-2 rounded-full bg-${insight.color}-100`}>
              <insight.icon className={`w-5 h-5 text-${insight.color}-600`} />
            </div>
            <div>
              <h4 className="font-semibold text-gray-800">{insight.title}</h4>
              <p className="text-gray-600 mt-1">{insight.message}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HealthInsights;
