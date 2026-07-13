import React from 'react';

interface AvatarProps {
  src?: string;
  name?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const Avatar: React.FC<AvatarProps> = ({
  src,
  name = '?',
  size = 'md'
}) => {
  const sizes = {
    sm: "w-8 h-8 text-xs",
    md: "w-12 h-12 text-sm",
    lg: "w-16 h-16 text-lg"
  };

  const initial = name.charAt(0).toUpperCase();

  return (
    <div className={`relative rounded-full overflow-hidden flex items-center justify-center shrink-0 border border-white/10 ${sizes[size]} bg-apple-blue text-white font-bold`}>
      {src ? (
        <img 
          src={src} 
          alt={name} 
          className="w-full h-full object-cover"
        />
      ) : (
        <span>{initial}</span>
      )}
    </div>
  );
};
export default Avatar;
