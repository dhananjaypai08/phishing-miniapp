import { cn } from '../../lib/utils';

interface LoaderProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function Loader({ className, size = 'md' }: LoaderProps) {
  const sizeClasses = {
    sm: 'h-4 w-4 border-2',
    md: 'h-6 w-6 border-2',
    lg: 'h-8 w-8 border-3',
  };

  return (
    <div
      className={cn(
        'inline-block rounded-full border-t-transparent border-r-transparent border-b-transparent border-l-primary animate-spin',
        sizeClasses[size],
        className
      )}
      aria-label="Loading"
      role="status"
    />
  );
}

