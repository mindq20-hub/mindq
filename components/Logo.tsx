
import React from 'react';

interface LogoProps {
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ className = "w-12 h-12" }) => {
  return (
    <img 
      src="/logo.png" 
      alt="MindQ Logo" 
      className={`${className} object-contain select-none pointer-events-none drop-shadow-sm`}
      loading="eager"
      onError={(e) => {
        // Fallback para evitar ícone de erro visível se a imagem ainda estiver carregando ou falhar
        (e.target as HTMLImageElement).style.opacity = '0';
      }}
      onLoad={(e) => {
        (e.target as HTMLImageElement).style.opacity = '1';
      }}
    />
  );
};
