import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  BookOpen, 
  Compass, 
  FileText, 
  Code2, 
  TrendingUp, 
  Settings, 
  ShieldAlert 
} from 'lucide-react';
import { useUser } from '@clerk/clerk-react';

interface MenuItem {
  name: string;
  path: string;
  icon: any;
}

export const Sidebar: React.FC = () => {
  const { user } = useUser();
  const role = (user?.publicMetadata?.role as string) || 'student';

  const menuItems: MenuItem[] = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Formations', path: '/courses', icon: BookOpen },
    { name: 'Roadmaps', path: '/roadmaps', icon: Compass },
    { name: 'PDFs', path: '/pdfs', icon: FileText },
    { name: 'Projets', path: '/projects', icon: Code2 },
    { name: 'Progression', path: '/progress', icon: TrendingUp },
    { name: 'Paramètres', path: '/settings', icon: Settings },
  ];

  if (role === 'admin') {
    menuItems.push({ name: 'Admin', path: '/admin', icon: ShieldAlert });
  }

  return (
    <aside className="w-64 glass-panel h-[calc(100vh-2rem)] rounded-3xl m-4 p-6 flex flex-col gap-8 border border-white/10 shrink-0 sticky top-4">
      <div className="flex items-center gap-3 px-2">
        <div className="w-10 h-10 rounded-full bg-apple-blue flex items-center justify-center font-bold text-white text-lg">
          {user?.firstName?.[0] || 'U'}
        </div>
        <div>
          <div className="font-bold text-white truncate max-w-[140px]">
            {user?.fullName || 'Utilisateur'}
          </div>
          <div className="text-xs text-apple-gray capitalize">{role}</div>
        </div>
      </div>

      <nav className="flex flex-col gap-1.5 flex-grow">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={(props: any) => 
                `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                  props.isActive 
                    ? 'bg-apple-blue text-white shadow-lg shadow-apple-blue/15' 
                    : 'text-apple-gray hover:text-white hover:bg-white/5'
                }`
              }
            >
              <Icon className="w-5 h-5" />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
};
export default Sidebar;
