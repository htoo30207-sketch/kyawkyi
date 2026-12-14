import type { ReactNode } from 'react';
import { Film, Search } from 'lucide-react';

interface EmptyStateProps {
  title?: string;
  description?: string;
  icon?: 'film' | 'search';
  action?: ReactNode;
}

function EmptyState({
  title = 'No movies found',
  description = 'There are no movies to display right now.',
  icon = 'film',
  action,
}: EmptyStateProps) {
  const Icon = icon === 'search' ? Search : Film;

  return (
    <div className="flex min-h-[280px] flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-surface/50 px-6 py-10 text-center">
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-brand/10">
        <Icon
          size={30}
          className="text-brand"
          aria-hidden="true"
        />
      </div>

      <h3 className="mb-2 text-xl font-bold text-white">
        {title}
      </h3>

      <p className="mb-5 max-w-sm text-sm leading-6 text-gray-400">
        {description}
      </p>

      {action && <div>{action}</div>}
    </div>
  );
}

export default EmptyState;
