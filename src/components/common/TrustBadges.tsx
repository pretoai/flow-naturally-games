
import React from 'react';
import { Shield, Phone, Users, Award } from 'lucide-react';

interface TrustBadgesProps {
  isHighContrast?: boolean;
  variant?: 'horizontal' | 'grid';
}

export const TrustBadges: React.FC<TrustBadgesProps> = ({ 
  isHighContrast = false, 
  variant = 'horizontal' 
}) => {
  const badges = [
    {
      icon: Shield,
      title: "100% Secure",
      description: "Bank-level security for your peace of mind"
    },
    {
      icon: Phone,
      title: "Phone Support",
      description: "Real people ready to help at 1-800-BRAIN-55"
    },
    {
      icon: Users,
      title: "Family Sharing",
      description: "Share with up to 6 family members"
    },
    {
      icon: Award,
      title: "Senior-First Design",
      description: "Made specifically for adults 55+"
    }
  ];

  const gridClasses = variant === 'grid' 
    ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'
    : 'flex flex-wrap justify-center gap-6';

  return (
    <div className={gridClasses}>
      {badges.map((badge, index) => (
        <div 
          key={index}
          className={`flex flex-col items-center text-center p-4 rounded-lg ${
            isHighContrast 
              ? 'bg-white text-black border-2 border-black' 
              : 'bg-gray-50 border border-gray-200'
          }`}
        >
          <badge.icon className="h-8 w-8 text-primary mb-3" />
          <h3 className="text-lg font-semibold mb-2">{badge.title}</h3>
          <p className="text-base text-muted-foreground leading-relaxed">
            {badge.description}
          </p>
        </div>
      ))}
    </div>
  );
};
