import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import CornerFrame from '../components/ui/CornerFrame';

function NotFound() {
  return (
    <section className="relative z-20 flex min-h-[80vh] items-center justify-center px-5 pt-24">
      <CornerFrame className="max-w-lg p-10 text-center space-y-5">
        <span className="section-eyebrow">Error // 404</span>
        <h1 className="font-vt text-7xl text-white">404</h1>
        <p className="text-sm leading-relaxed text-white/65">
          The requested route does not exist in this portfolio architecture.
        </p>
        <div className="pt-2">
          <Link to="/" className="btn btn-primary px-6 py-3">
            <ArrowLeft className="h-3.5 w-3.5" />
            Return Home
          </Link>
        </div>
      </CornerFrame>
    </section>
  );
}

export default NotFound;
