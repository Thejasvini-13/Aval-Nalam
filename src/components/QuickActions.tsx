import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, Calendar, Heart, Baby, Shield } from 'lucide-react';

const QuickActions: React.FC = () => {
  const actions = [
    {
      icon: Plus,
      label: 'Log Symptoms',
      description: 'Track your daily health',
      to: '/menstrual',
      color: 'rose'
    },
    {
      icon: Calendar,
      label: 'Book Appointment',
      description: 'Schedule with doctor',
      to: '/pregnancy',
      color: 'blue'
    },
    {
      icon: Heart,
      label: 'Health Tips',
      description: 'Personalized advice',
      to: '/motherhood',
      color: 'green'
    },
    {
      icon: Shield,
      label: 'Update Vaccines',
      description: 'Track immunizations',
      to: '/vaccination',
      color: 'purple'
    }
  ];

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <h3 className="text-xl font-semibold text-gray-800 mb-6">Quick Actions</h3>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {actions.map((action, index) => (
          <Link
            key={index}
            to={action.to}
            className="group p-4 rounded-xl border border-gray-200 hover:border-rose-300 hover:shadow-md transition-all"
          >
            <div className={`w-12 h-12 rounded-xl bg-${action.color}-100 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
              <action.icon className={`w-6 h-6 text-${action.color}-600`} />
            </div>
            <h4 className="font-semibold text-gray-800 mb-1">{action.label}</h4>
            <p className="text-sm text-gray-500">{action.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;
