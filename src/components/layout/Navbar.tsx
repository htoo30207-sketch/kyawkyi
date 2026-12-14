
import {
  Home,
  Film,
  Heart,
} from 'lucide-react';

import { Link } from 'react-router-dom';

interface NavbarProps {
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

function Navbar({ activePath = '/' }: NavbarProps) {
  return (
    <nav className="border-b border-white/10 bg-background">
      <div className="mx-auto flex max-w-7xl items-center gap-8 px-5 py-3">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activePath === item.path;

          return (
            <Link
              key={item.path}
              to={item.path}
              aria-current={active ? 'page' : undefined}
              className={[
                'flex items-center gap-2 text-sm font-medium transition',
                active
                  ? 'text-brand'
                  : 'text-gray-400 hover:text-white',
              ].join(' ')}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export default Navbar;


