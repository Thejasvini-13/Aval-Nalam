import React from 'react';
import { DivideIcon as LucideIcon } from 'lucide-react';

interface StatsCardProps {
  icon: LucideIcon;
  title: string;
  value: string;
  subtitle: string;
  color: 'rose' | 'blue' | 'green' | 'purple';
}

const StatsCard: React.FC<StatsCardProps> = ({ icon: Icon, title, value, subtitle, color }) => {
  const colorClasses = {
    rose: 'from-rose-500 to-rose-400',
    blue: 'from-blue-500 to-blue-400',
    green: 'from-green-500 to-green-400',
    purple: 'from-purple-500 to-purple-400',
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-xl bg-gradient-to-br ${colorClasses[color]}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
      <h3 className="text-sm font-medium text-gray-600 uppercase tracking-wide">{title}</h3>
      <p className="text-2xl font-bold text-gray-800 mt-1">{value}</p>
      <p className="text-gray-500 text-sm mt-1">{subtitle}</p>
    </div>
  );
};

export default StatsCard;
