import { Link } from "react-router-dom";
import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="container-app grid min-h-[70vh] place-items-center py-20 text-center">
      <div>
        <span className="grid h-20 w-20 place-items-center rounded-3xl bg-brand-50 text-brand-500 mx-auto">
          <Compass size={36} />
        </span>
        <p className="mt-6 font-display text-6xl font-extrabold text-ink-900">404</p>
        <h1 className="mt-2 font-display text-2xl font-bold text-ink-900">
          Page not found
        </h1>
        <p className="mt-2 max-w-sm text-ink-500">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link to="/" className="btn-primary btn-md">Go home</Link>
          <Link to="/jobs" className="btn-outline btn-md">Browse jobs</Link>
        </div>
      </div>
    </div>
  );
}
