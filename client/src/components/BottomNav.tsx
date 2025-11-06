import { Home, Clock, TrendingUp, Settings } from 'lucide-react';
import { Link, useLocation } from 'wouter';

export default function BottomNav() {
  const [location] = useLocation();
  
  const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/timer', icon: Clock, label: 'Timer' },
    { path: '/progress', icon: TrendingUp, label: 'Progress' },
    { path: '/settings', icon: Settings, label: 'Settings' },
  ];
  
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-card-border z-50">
      <div className="max-w-md mx-auto px-4 h-16 flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location === item.path;
          
          return (
            <Link key={item.path} href={item.path}>
              <button
                className={`flex flex-col items-center justify-center min-w-[60px] min-h-[44px] px-2 py-1 rounded-md transition-colors ${
                  isActive ? 'text-primary' : 'text-muted-foreground'
                } hover-elevate active-elevate-2`}
                data-testid={`button-nav-${item.label.toLowerCase()}`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs mt-1">{item.label}</span>
              </button>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
