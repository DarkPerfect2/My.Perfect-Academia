import React from 'react';

interface SkeletonProps {
  className?: string;
  variant?: 'text' | 'rect' | 'circle';
}

export const Skeleton: React.FC<SkeletonProps> = ({
  className = '',
  variant = 'rect'
}) => {
  const shapes = {
    text: "h-4 w-full rounded-md",
    rect: "h-32 w-full rounded-2xl",
    circle: "h-12 w-12 rounded-full"
  };

  return (
    <div 
      className={`bg-white/5 animate-pulse ${shapes[variant]} ${className}`}
    />
  );
};
export default Skeleton;
