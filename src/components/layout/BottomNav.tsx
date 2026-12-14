import {
  Home,
  Film,
  Heart,
  Compass,
} from 'lucide-react';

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
    label: 'Explore',
    path: '/explore',
    icon: Compass,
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
      <div className="mx-auto grid max-w-lg grid-cols-4 px-2 pb-[env(safe-area-inset-bottom)]">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activePath === item.path;

          return (
            <a
              key={item.path}
              href={item.path}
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
            </a>
          );
        })}
      </div>
    </nav>
  );
}

export default BottomNav;
