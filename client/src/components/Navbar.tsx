import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth, UserButton } from '@clerk/clerk-react';
import { GraduationCap } from 'lucide-react';
import Button from './Button';

export const Navbar: React.FC = () => {
  const { isSignedIn } = useAuth();
  const navigate = useNavigate();

  return (
    <nav className="glass-navbar fixed top-0 left-0 right-0 z-40 transition-apple">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-white font-bold text-lg tracking-tight hover:opacity-90 transition-opacity">
          <GraduationCap className="w-6 h-6 text-apple-blue" />
          <span>My.Perfect<span className="text-apple-blue">|</span>Academia</span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm text-apple-gray font-medium">
          <Link to="/" className="hover:text-white transition-colors">Accueil</Link>
          {isSignedIn && (
            <>
              <Link to="/dashboard" className="hover:text-white transition-colors">Dashboard</Link>
              <Link to="/courses" className="hover:text-white transition-colors">Formations</Link>
              <Link to="/projects" className="hover:text-white transition-colors">Projets</Link>
            </>
          )}
        </div>

        <div className="flex items-center gap-4">
          {isSignedIn ? (
            <div className="flex items-center gap-4">
              <Link to="/dashboard" className="text-sm text-apple-gray hover:text-white transition-colors font-medium">Mon Espace</Link>
              <UserButton afterSignOutUrl="/" />
            </div>
          ) : (
            <>
              <Button variant="glass" size="sm" onClick={() => navigate('/sign-in')}>
                Se connecter
              </Button>
              <Button variant="primary" size="sm" onClick={() => navigate('/sign-up')}>
                Commencer
              </Button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};
export default Navbar;
