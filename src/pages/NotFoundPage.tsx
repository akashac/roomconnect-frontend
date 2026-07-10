import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return <div className="p-12 text-center"><h1 className="text-3xl font-bold">Page not found</h1><Link className="mt-4 inline-block text-brand-600" to="/">Return home</Link></div>;
}

