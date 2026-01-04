
import React from 'react';
import { Button } from './Button';

interface ModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  buttonText: string;
  onClose: () => void;
  icon?: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ isOpen, title, message, buttonText, onClose, icon }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 max-w-md w-full shadow-2xl transform animate-in zoom-in-95 duration-300">
        <div className="flex flex-col items-center text-center">
          {icon && (
            <div className="mb-6 bg-indigo-500/10 p-4 rounded-full text-indigo-400">
              {icon}
            </div>
          )}
          <h2 className="text-2xl font-bold mb-4 text-white">{title}</h2>
          <p className="text-slate-400 mb-8 leading-relaxed">{message}</p>
          <Button onClick={onClose} fullWidth size="lg">
            {buttonText}
          </Button>
        </div>
      </div>
    </div>
  );
};
