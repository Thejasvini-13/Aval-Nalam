import React from 'react';
import { TrendingUp, Calendar, Heart, AlertTriangle } from 'lucide-react';

const CycleInsights: React.FC = () => {
  const insights = [
    {
      icon: TrendingUp,
      title: 'Cycle Regularity',
      description: 'Your cycle has been consistent for the past 3 months',
      status: 'positive',
      value: '28 days average'
    },
    {
      icon: Calendar,
      title: 'Next Fertile Window',
      description: 'Based on your cycle pattern',
      status: 'info',
      value: 'March 18-22'
    },
    {
      icon: Heart,
      title: 'Symptom Patterns',
      description: 'You typically experience mild cramps on day 2-3',
      status: 'neutral',
      value: 'Predictable'
    },
    {
      icon: AlertTriangle,
      title: 'Recommendation',
      description: 'Consider iron supplements during menstruation',
      status: 'warning',
      value: 'Consult doctor'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'positive': return 'green';
      case 'warning': return 'amber';
      case 'info': return 'blue';
      default: return 'gray';
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <h2 className="text-xl font-semibold text-gray-800 mb-6">Cycle Insights</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {insights.map((insight, index) => {
          const color = getStatusColor(insight.status);
          return (
            <div key={index} className="p-4 border border-gray-200 rounded-xl hover:shadow-md transition-shadow">
              <div className="flex items-start space-x-4">
                <div className={`p-2 rounded-lg bg-${color}-100`}>
                  <insight.icon className={`w-5 h-5 text-${color}-600`} />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800 mb-1">{insight.title}</h3>
                  <p className="text-gray-600 text-sm mb-2">{insight.description}</p>
                  <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium bg-${color}-100 text-${color}-700`}>
                    {insight.value}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CycleInsights;
