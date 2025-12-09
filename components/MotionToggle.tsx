'use client';

interface MotionToggleProps {
  reduceMotion: boolean;
  onToggle: () => void;
}

export default function MotionToggle({ reduceMotion, onToggle }: MotionToggleProps) {
  return (
    <button
      onClick={onToggle}
      className="fixed bottom-6 left-6 z-50 glass-card-hover p-3 rounded-full transition-all duration-300 hover:scale-110"
      aria-label={reduceMotion ? 'Enable animations' : 'Disable animations'}
      title={reduceMotion ? 'Enable animations' : 'Disable animations'}
    >
      <svg 
        className="w-6 h-6" 
        fill="none" 
        stroke="currentColor" 
        viewBox="0 0 24 24"
      >
        {reduceMotion ? (
          <>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v6m3-3H9" />
          </>
        ) : (
          <>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h.01M15 14h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 10h.01M15 14h.01M12 3v18" />
          </>
        )}
      </svg>
    </button>
  );
}