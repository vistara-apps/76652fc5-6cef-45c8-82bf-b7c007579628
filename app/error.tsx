'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-bg flex items-center justify-center">
      <div className="text-center space-y-6 max-w-md">
        <div className="w-16 h-16 bg-red-400 bg-opacity-20 rounded-lg flex items-center justify-center mx-auto">
          <span className="text-2xl">⚠️</span>
        </div>
        
        <div>
          <h2 className="text-2xl font-bold text-text-primary mb-2">
            Something went wrong!
          </h2>
          <p className="text-text-secondary">
            We encountered an error while loading your treasury dashboard.
          </p>
        </div>
        
        <button
          onClick={reset}
          className="btn-primary"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
