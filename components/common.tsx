
import React from 'react';

export const Loader: React.FC = () => (
  <div className="flex flex-col items-center justify-center p-8 text-center animate-fade-in-up">
    <svg className="animate-spin h-12 w-12 text-orange-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
    <p className="mt-4 text-lg text-slate-600 dark:text-slate-300 font-semibold">Fetching your delicious recipe...</p>
  </div>
);

interface ErrorDisplayProps {
  message: string;
}

export const ErrorDisplay: React.FC<ErrorDisplayProps> = ({ message }) => (
  <div className="bg-red-100 dark:bg-red-900/50 border-l-4 border-red-500 text-red-700 dark:text-red-200 p-4 rounded-lg shadow-md animate-fade-in-up" role="alert">
    <p className="font-bold">Oh no! 😵</p>
    <p>{message}</p>
  </div>
);


export const WelcomeMessage: React.FC = () => (
    <div className="text-center p-8 bg-white/30 dark:bg-slate-800/30 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 animate-fade-in-up">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">Welcome to the Recipe Universe!</h2>
        <p className="text-slate-600 dark:text-slate-300">
            Tell me what you're craving, pick a language, and I'll whip up a fantastic, emoji-filled recipe for you.
        </p>
    </div>
);
