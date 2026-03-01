import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from './ui/Button';
import { FileText, LayoutDashboard, LayoutGrid, Plus, Settings, User } from 'lucide-react';
import { cn } from '../lib/utils';

export const Navbar = () => {
  const location = useLocation();

  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Templates', path: '/templates', icon: LayoutGrid },
    { name: 'Editor', path: '/editor', icon: FileText },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-white border-b-4 border-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-brutal-yellow border-4 border-black flex items-center justify-center font-display font-black text-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                B
              </div>
              <span className="font-display font-black text-2xl tracking-tighter uppercase hidden sm:block">
                BrutalCV
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-4">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={cn(
                      "flex items-center gap-2 px-4 py-2 font-display font-bold uppercase tracking-wide border-2 border-transparent transition-all",
                      isActive
                        ? "bg-brutal-yellow border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                        : "hover:bg-black/5"
                    )}
                  >
                    <Icon size={18} />
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Button variant="outline" size="icon" className="md:hidden">
              <Plus size={20} />
            </Button>
            <div className="h-10 w-10 rounded-full border-4 border-black bg-brutal-blue flex items-center justify-center font-bold shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              JD
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};
