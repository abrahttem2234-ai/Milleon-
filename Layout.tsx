import React from 'react';
import { useApp } from '../context/AppContext';
import { Globe, LogOut, ShieldCheck, Lock } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export const Layout = ({ children }: { children: React.ReactNode }) => {
  const { language, setLanguage, user, logout, isAdmin } = useApp();
  const navigate = useNavigate();

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ar' : 'en');
  };

  return (
    <div className={`min-h-screen bg-gray-50 text-gray-900 font-sans ${language === 'ar' ? 'dir-rtl' : 'dir-ltr'}`} dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <nav className="bg-white shadow-sm sticky top-0 z-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
              <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center shadow-inner">
                <span className="text-white font-bold">$</span>
              </div>
              <span className="font-bold text-xl tracking-tight text-gray-800">MillionGoal</span>
            </div>
            
            <div className="flex items-center gap-4">
              <button 
                onClick={toggleLanguage}
                className="p-2 rounded-full hover:bg-gray-100 transition-colors flex items-center gap-1 text-sm font-medium text-gray-600"
              >
                <Globe size={18} />
                <span>{language === 'en' ? 'AR' : 'EN'}</span>
              </button>

              {user && (
                <div className="flex items-center gap-3">
                  <span className="hidden sm:block text-sm font-medium text-gray-600">{user.name}</span>
                  <button 
                    onClick={logout}
                    className="p-2 rounded-full hover:bg-red-50 text-red-500 transition-colors"
                    title={language === 'ar' ? 'تسجيل خروج' : 'Logout'}
                  >
                    <LogOut size={18} />
                  </button>
                </div>
              )}
              
              {/* Header Admin Icon - Only visible if not logged in */}
              {!user && !isAdmin && (
                  <Link to="/admin" className="text-gray-400 hover:text-gray-600 p-2">
                      <ShieldCheck size={20} />
                  </Link>
              )}
            </div>
          </div>
        </div>
      </nav>
      
      <main className="relative min-h-[calc(100vh-140px)]">
        {children}
      </main>

      <footer className="bg-gray-900 text-gray-400 py-8 mt-auto border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p>&copy; 2025 MillionGoal. All rights reserved.</p>
          
          <div className="flex items-center gap-4">
            <Link to="/admin" className="flex items-center gap-1 hover:text-white transition-colors text-xs opacity-50 hover:opacity-100">
              <Lock size={12} />
              Admin Access
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
};
