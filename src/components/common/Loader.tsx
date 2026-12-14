import { Loader2 } from 'lucide-react';

interface LoaderProps {
  text?: string;
  fullScreen?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const sizeStyles = {
  sm: 'h-5 w-5',
  md: 'h-8 w-8',
  lg: 'h-12 w-12',
};

function Loader({
  text = 'Loading...',
  fullScreen = false,
  size = 'md',
}: LoaderProps) {
  return (
    <div
      className={[
        'flex flex-col items-center justify-center gap-3',
        fullScreen ? 'min-h-screen w-full' : 'py-8',
      ].join(' ')}
      role="status"
      aria-live="polite"
    >
      <Loader2
        className={`${sizeStyles[size]} animate-spin text-brand`}
        aria-hidden="true"
      />

      {text && (
        <p className="text-sm font-medium text-gray-400">
          {text}
        </p>
      )}

      <span className="sr-only">Loading</span>
    </div>
  );
}

export default Loader;
