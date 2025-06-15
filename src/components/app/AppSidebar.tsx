
import React from 'react';
import { Button } from '@/components/ui/button';
import { Home, BarChart3, Users, Settings, HelpCircle, Phone, LogOut } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

interface AppSidebarProps {
  isHighContrast: boolean;
}

export const AppSidebar: React.FC<AppSidebarProps> = ({ isHighContrast }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { icon: Home, label: 'My Gaming Flow', path: '/dashboard' },
    { icon: BarChart3, label: 'Progress', path: '/progress' },
    { icon: Users, label: 'Family Flow', path: '/family' },
    { icon: Settings, label: 'Settings', path: '/settings' },
    { icon: HelpCircle, label: 'Help', path: '/support' },
  ];

  const handleLogout = () => {
    console.log('User logged out');
    navigate('/');
  };

  return (
    <aside className={`fixed left-0 top-0 h-full w-64 z-50 flex flex-col ${
      isHighContrast 
        ? 'bg-black text-white border-white' 
        : 'bg-white text-gray-900 border-gray-200'
    } border-r shadow-lg`}>
      <div className="p-6 flex-1">
        {/* Logo */}
        <div className="flex items-center mb-8">
          <Link to="/dashboard">
            <h1 className="text-2xl font-bold text-primary">Reveflow</h1>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="space-y-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link key={item.path} to={item.path}>
                <Button
                  variant={isActive ? "default" : "ghost"}
                  className={`w-full justify-start min-h-[50px] text-lg px-4 ${
                    isActive ? 'bg-primary text-primary-foreground' : ''
                  }`}
                >
                  <item.icon className="mr-3 h-5 w-5" />
                  {item.label}
                </Button>
              </Link>
            );
          })}
        </nav>

        {/* Support Section */}
        <div className={`mt-8 p-4 rounded-lg ${
          isHighContrast ? 'bg-gray-800' : 'bg-blue-50'
        }`}>
          <p className="text-sm font-medium mb-2">Need Help?</p>
          <div className="flex items-center gap-2 text-lg font-bold text-primary">
            <Phone className="h-4 w-4" />
            1-800-REVEFLOW
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Available 8AM-8PM EST
          </p>
        </div>
      </div>

      {/* Logout Button at Bottom */}
      <div className="p-6 border-t">
        <Button
          variant="ghost"
          onClick={handleLogout}
          className="w-full justify-start min-h-[50px] text-lg px-4 text-red-600 hover:text-red-700 hover:bg-red-50"
        >
          <LogOut className="mr-3 h-5 w-5" />
          Sign Out
        </Button>
      </div>
    </aside>
  );
};
