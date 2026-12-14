
import {
  Home,
  Film,
  Heart,
} from 'lucide-react';

import { Link } from 'react-router-dom';

interface BottomNavProps {
  activePath?: string;
}

const navItems = [
  {
    label: 'Home',
    path: '/',
    icon: Home,
  },
  {
    label: 'Movies',
    path: '/movies',
    icon: Film,
  },
  {
    label: 'Favorites',
    path: '/favorites',
    icon: Heart,
  },
];

function BottomNav({ activePath = '/' }: BottomNavProps) {
  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-white/10 bg-background/95 backdrop-blur-lg md:hidden"
    >
      <div className="mx-auto grid max-w-lg grid-cols-3 px-2 pb-[env(safe-area-inset-bottom)]">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activePath === item.path;

          return (
            <Link
              key={item.path}
              to={item.path}
              aria-current={active ? 'page' : undefined}
              className={[
                'flex flex-col items-center justify-center gap-1 py-3 text-xs font-medium transition',
                active
                  ? 'text-brand'
                  : 'text-gray-500 hover:text-white',
              ].join(' ')}
            >
              <Icon size={21} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export default BottomNav;
