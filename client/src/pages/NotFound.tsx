import { Link } from 'react-router-dom';
import { Home, RotateCcw } from 'lucide-react';

function NotFound() {
  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 bg-[#0a0a0b] pt-20">
      <div className="text-center">
        <h1 className="text-8xl font-bold text-amber-400 mb-4 font-mono">404</h1>
        <h2 className="text-3xl font-semibold text-zinc-100 mb-4">Page Not Found</h2>
        <p className="text-zinc-400 mb-8 max-w-md mx-auto">
          Sorry, we couldn&apos;t find the page you&apos;re looking for. It might have been moved or doesn&apos;t exist.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/" className="btn btn-primary px-6 py-3">
            <Home className="w-4 h-4" />
            Go Home
          </Link>
          <button
            onClick={() => window.history.back()}
            className="btn btn-secondary px-6 py-3"
          >
            <RotateCcw className="w-4 h-4" />
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
}

export default NotFound;
