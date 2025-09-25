export default function Loading() {
  return (
    <div className="min-h-screen bg-bg flex items-center justify-center">
      <div className="text-center space-y-4">
        <div className="w-12 h-12 bg-accent rounded-lg animate-pulse mx-auto"></div>
        <div className="space-y-2">
          <div className="h-4 bg-surface rounded w-48 animate-pulse"></div>
          <div className="h-3 bg-surface rounded w-32 animate-pulse mx-auto"></div>
        </div>
      </div>
    </div>
  );
}
