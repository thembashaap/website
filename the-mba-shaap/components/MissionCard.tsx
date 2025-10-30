
import React from 'react';

interface MissionCardProps {
  title: string;
  description: string;
}

export const MissionCard: React.FC<MissionCardProps> = ({ title, description }) => {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300 text-center h-full">
      <h3 className="text-2xl font-serif font-bold text-brand-green mb-3">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
};
