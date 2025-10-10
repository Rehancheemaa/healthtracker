import React, { ReactNode } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

interface PageLayoutProps {
  title: string;
  children: ReactNode;
  headerAction?: ReactNode;
}

const PageLayout: React.FC<PageLayoutProps> = ({ title, children, headerAction }) => {
  const { currentUser, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Link to="/" className="flex items-center space-x-2">
              <svg className="h-8 w-8 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10a1 1 0 01-1.64 0l-7-10A1 1 0 012 8h4V2a1 1 0 011.707-.708l3.3 3.292 3.293-3.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span className="text-xl font-bold text-gray-900">HealthTracker</span>
            </Link>
            
            <div className="flex items-center space-x-4">
              {headerAction}
              {currentUser && (
                <button
                  onClick={logout}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
                >
                  <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  Logout
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Page Header */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <div className="md:flex md:items-center md:justify-between">
            <div className="flex-1 min-w-0">
              <h2 className="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
                {title}
              </h2>
              {currentUser && (
                <p className="mt-1 text-sm text-gray-500">
                  Welcome back, {currentUser?.displayName || 'User'}!
                </p>
              )}
            </div>
            <div className="mt-4 flex md:mt-0 md:ml-4">
              {headerAction}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1">
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          {children}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-8">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-gray-500">
            &copy; {new Date().getFullYear()} HealthTracker. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default PageLayout;
