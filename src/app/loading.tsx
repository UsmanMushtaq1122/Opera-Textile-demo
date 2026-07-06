export default function Loading() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white dark:bg-dark z-50">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-teal/30 border-t-teal rounded-full animate-spin" />
        <p className="text-sm text-silver-dark">Loading...</p>
      </div>
    </div>
  );
}
