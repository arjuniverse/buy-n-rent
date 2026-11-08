import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import EmptyState from '../components/ui/EmptyState';

export default function NotFound() {
  return (
    <div className="container-page py-24">
      <EmptyState
        icon={Compass}
        title="Page not found"
        text="The page you are looking for does not exist or has moved."
        action={
          <div className="flex gap-3">
            <Link to="/" className="btn-primary">Go home</Link>
            <Link to="/explore" className="btn-outline">Browse listings</Link>
          </div>
        }
      />
    </div>
  );
}
