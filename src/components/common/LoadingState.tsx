import React from 'react';
import { Loader2 } from 'lucide-react';

interface LoadingStateProps {
  message?: string;
  subMessage?: string;
  fullscreen?: boolean;
}

export const LoadingState: React.FC<LoadingStateProps> = ({
  message = 'Loading compliance records...',
  subMessage = 'Synchronizing with statutory regulatory calendars',
  fullscreen = false
}) => {
  const content = (
    <div className="flex flex-col items-center justify-center p-8 text-center animate-in fade-in duration-200">
      <div className="relative mb-4">
        <div className="w-10 h-10 rounded-full border-2 border-slate-200 border-t-indigo-600 animate-spin" />
        <Loader2 className="absolute inset-0 m-auto text-indigo-600 opacity-20" size={18} />
      </div>
      <p className="text-sm font-semibold text-slate-800">{message}</p>
      {subMessage && (
        <p className="text-xs text-slate-500 mt-1 max-w-sm">{subMessage}</p>
      )}
    </div>
  );

  if (fullscreen) {
    return (
      <div className="fixed inset-0 bg-slate-50/80 backdrop-blur-xs flex items-center justify-center z-50">
        {content}
      </div>
    );
  }

  return <div className="py-12 flex justify-center">{content}</div>;
};
