import React, { useState, useEffect } from "react";
import { Outlet, NavLink, useLocation } from "react-router-dom";

export default function Finance() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isOnline, setIsOnline] = useState(true);
  const location = useLocation();

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Check online status
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white">
      {/* Enhanced Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-80 h-80 bg-blue-600 rounded-full filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute top-1/3 right-20 w-96 h-96 bg-indigo-600 rounded-full filter blur-3xl opacity-15 animate-pulse delay-700"></div>
        <div className="absolute bottom-20 left-1/4 w-64 h-64 bg-cyan-500 rounded-full filter blur-3xl opacity-10 animate-pulse delay-500"></div>
        <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-purple-600 rounded-full filter blur-3xl opacity-15 animate-pulse delay-300"></div>
        
        {/* Grid Pattern Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]"></div>
        
        {/* Animated Particles */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full opacity-30"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `float ${10 + Math.random() * 10}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 5}s`
              }}
            />
          ))}
        </div>
      </div>

      {/* Enhanced Header */}
      <header className="fixed top-0 w-full z-50 bg-white/5 backdrop-blur-xl border-b border-white/10 shadow-2xl">
        <div className="w-full px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative group">
                <div className="h-16 w-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl shadow-2xl flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-500">
                  <span className="text-2xl">💰</span>
                </div>
                <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-400 rounded-full border-4 border-slate-900 animate-pulse"></div>
              </div>
              <div>
                <h1 className="text-2xl md:text-4xl font-bold text-white">
                  College Finance Dashboard
                </h1>
                <p className="text-sm mt-1 text-blue-200 flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full animate-pulse ${isOnline ? 'bg-green-400' : 'bg-red-400'}`}></span>
                  Real-time Budget Allocation & Utilization Management
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-6">
              {/* Status Indicators */}
              <div className="hidden md:flex items-center gap-4">
                <div className="text-center px-4 py-2 bg-white/5 rounded-xl border border-white/10 backdrop-blur-sm">
                  <div className="text-xs text-blue-200">System Status</div>
                  <div className="font-semibold text-green-400 flex items-center gap-1">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    Operational
                  </div>
                </div>
              </div>

              <button 
                onClick={() => window.history.back()}
                className="bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 backdrop-blur-sm border border-white/20 hover:scale-105 hover:shadow-lg flex items-center gap-2 group"
              >
                <svg className="w-5 h-5 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Back to Admin
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Enhanced Navigation */}
      <nav className="fixed top-24 w-full z-40 bg-white/5 backdrop-blur-md border-b border-white/10 py-6">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex items-center justify-center">
            <div className="relative group">
              <NavLink 
                to="/finance/budgetallocation" 
                className={({ isActive }) => 
                  `relative px-12 py-5 rounded-2xl font-bold text-lg transition-all duration-500 backdrop-blur-sm border-2 flex items-center gap-4 group ${
                    isActive 
                      ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white border-blue-400 shadow-2xl transform scale-105' 
                      : 'bg-white/10 text-white border-white/20 hover:bg-white/20 hover:scale-105 hover:shadow-lg'
                  }`
                }
              >
                {/* Animated Icon */}
                <div className="relative">
                  <div className={`p-3 rounded-xl ${location.pathname.includes('budgetallocation') ? 'bg-white/20' : 'bg-white/10 group-hover:bg-white/20'} transition-all duration-300`}>
                    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  {location.pathname.includes('budgetallocation') && (
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-blue-400 rounded-full animate-ping"></div>
                  )}
                </div>
                
                <div className="text-center">
                  <div className="font-semibold">Budget Allocation & Utilization</div>
                  <div className="text-xs opacity-80 mt-1">Manage department budgets efficiently</div>
                </div>

                {/* Active Indicator */}
                {location.pathname.includes('budgetallocation') && (
                  <>
                    <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-4 h-1 bg-blue-400 rounded-full animate-pulse"></div>
                  </>
                )}
              </NavLink>
            </div>
          </div>
        </div>
      </nav>

      {/* Enhanced Main Content */}
      <main className="pt-56 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Welcome Banner */}
          <div className="mb-8">
            <div className="bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl relative overflow-hidden">
              <div className="relative z-10">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-3 flex items-center gap-3">
                      <span className="p-2 bg-white/10 rounded-lg">
                        🎯
                      </span>
                      Welcome to Budget Management
                    </h3>
                    <p className="text-blue-200 text-lg leading-relaxed">
                      Streamline your institution's financial planning with real-time budget tracking, 
                      department-wise allocation insights, and comprehensive utilization analytics.
                    </p>
                  </div>
                  <div className="flex gap-4">
                    <div className="text-center p-4 bg-white/10 rounded-2xl border border-white/20 backdrop-blur-sm">
                      <div className="text-2xl font-bold text-green-400">100%</div>
                      <div className="text-sm text-blue-200">Secure</div>
                    </div>
                    <div className="text-center p-4 bg-white/10 rounded-2xl border border-white/20 backdrop-blur-sm">
                      <div className="text-2xl font-bold text-blue-400">24/7</div>
                      <div className="text-sm text-blue-200">Available</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Outlet Content with Enhanced Container */}
          <div className="relative">
            <div className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl overflow-hidden relative">
              <Outlet />
            </div>
          </div>
        </div>
      </main>

      {/* Enhanced Footer */}
      <footer className="fixed bottom-0 w-full bg-white/5 backdrop-blur-md border-t border-white/10 py-4">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 text-blue-200">
                <div className={`w-2 h-2 rounded-full animate-pulse ${isOnline ? 'bg-green-400' : 'bg-red-400'}`}></div>
                <span className="text-sm">System: {isOnline ? 'Online' : 'Offline'}</span>
              </div>
              <div className="hidden md:flex items-center gap-2 text-blue-300 text-sm">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {currentTime.toLocaleTimeString()}
              </div>
            </div>
            
            <div className="flex items-center gap-6 text-sm text-blue-200">
              <span>© 2024 College Finance System</span>
              <span className="hidden md:inline">•</span>
              <span className="hidden md:inline">v2.1.0</span>
              <span className="hidden md:inline">•</span>
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                Secure Connection
              </span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Quick Actions */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
        <button className="w-14 h-14 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full shadow-2xl flex items-center justify-center text-white hover:scale-110 transition-all duration-300 group relative">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-xs flex items-center justify-center animate-pulse border-2 border-slate-900">
            !
          </div>
        </button>
      </div>

      {/* Add CSS for floating animation in your global CSS file */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
      `}</style>
    </div>
  );
}