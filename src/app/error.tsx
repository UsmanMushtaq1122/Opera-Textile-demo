"use client";

import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-dark px-4">
      <div className="text-center max-w-md">
        <div className="w-16 h-16 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center mx-auto mb-6">
          <span className="text-2xl">!</span>
        </div>
        <h1 className="text-2xl font-bold text-navy dark:text-white mb-3">
          Something went wrong
        </h1>
        <p className="text-silver-dark mb-8 text-sm">
          {error?.message || "An unexpected error occurred. Please try again."}
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <button
            onClick={reset}
            className="px-6 py-3 bg-teal hover:bg-teal-dark text-white font-semibold rounded-xl transition-all text-sm"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="px-6 py-3 bg-white dark:bg-navy border border-silver-light/20 text-navy dark:text-white font-semibold rounded-xl transition-all text-sm"
          >
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
