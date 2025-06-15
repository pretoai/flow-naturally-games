
import React from 'react';
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
} from '@/components/ui/drawer';
import { Bell, CheckCircle, Info, AlertCircle } from 'lucide-react';

interface NotificationsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  isHighContrast: boolean;
}

export const NotificationsDrawer: React.FC<NotificationsDrawerProps> = ({
  isOpen,
  onClose,
  isHighContrast,
}) => {
  const notifications = [
    {
      id: 1,
      type: 'success',
      title: 'Daily Goal Achieved!',
      message: 'You completed your brain training session for today.',
      time: '2 hours ago',
      icon: CheckCircle,
    },
    {
      id: 2,
      type: 'info',
      title: 'New Feature Available',
      message: 'Check out the new memory challenge games.',
      time: '1 day ago',
      icon: Info,
    },
    {
      id: 3,
      type: 'reminder',
      title: 'Weekly Progress Report',
      message: 'Your weekly progress report is ready to view.',
      time: '3 days ago',
      icon: AlertCircle,
    },
  ];

  return (
    <Drawer open={isOpen} onOpenChange={onClose}>
      <DrawerContent className={`max-h-[80vh] ${
        isHighContrast ? 'bg-black text-white border-white' : 'bg-white text-gray-900'
      }`}>
        <DrawerHeader className="border-b">
          <DrawerTitle className="flex items-center gap-2 text-xl">
            <Bell className="h-5 w-5" />
            Notifications
          </DrawerTitle>
          <DrawerDescription>
            Stay updated with your progress and new features
          </DrawerDescription>
        </DrawerHeader>
        
        <div className="p-4 space-y-4 overflow-y-auto">
          {notifications.map((notification) => {
            const IconComponent = notification.icon;
            return (
              <div
                key={notification.id}
                className={`p-4 rounded-lg border ${
                  isHighContrast 
                    ? 'border-gray-700 bg-gray-900' 
                    : 'border-gray-200 bg-gray-50'
                } hover:opacity-80 transition-opacity`}
              >
                <div className="flex items-start gap-3">
                  <IconComponent className={`h-5 w-5 mt-1 ${
                    notification.type === 'success' ? 'text-green-500' :
                    notification.type === 'info' ? 'text-blue-500' :
                    'text-yellow-500'
                  }`} />
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg">{notification.title}</h3>
                    <p className={`text-base mt-1 ${
                      isHighContrast ? 'text-gray-300' : 'text-gray-600'
                    }`}>
                      {notification.message}
                    </p>
                    <span className={`text-sm ${
                      isHighContrast ? 'text-gray-400' : 'text-gray-500'
                    }`}>
                      {notification.time}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </DrawerContent>
    </Drawer>
  );
};
