
import React, { useState } from 'react'

// Header
export default function Header() {
  const [dark, setDark] = useState(true)
  const user = { name: 'John Smith', role: 'Agent' }

  const handleSignOut = () => {
    // Clear auth-related data and redirect to Homepage
    localStorage.removeItem('token');
    localStorage.removeItem('auth');
    localStorage.removeItem('user');
    sessionStorage.clear();
    window.location.replace('/');
  };

  const [profilePic, setProfilePic] = useState(() => localStorage.getItem('profilePic') || '');

  const handlePicChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const url = String(ev.target?.result || '');
      setProfilePic(url);
      try { localStorage.setItem('profilePic', url); } catch {}
    };
    reader.readAsDataURL(file);
  };

  return (
    <header className="sticky top-0 z-40 bg-gradient-to-r from-yellow-700 via-amber-600 to-yellow-700 shadow-lg border-b border-amber-300/30 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-4">
            <div className="text-2xl font-bold bg-gradient-to-r from-amber-200 to-yellow-200 bg-clip-text text-transparent flex items-center gap-3">
              <div className="bg-white/10 backdrop-blur rounded-lg p-2">
                <svg className="w-6 h-6 text-amber-300" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M3 7a1 1 0 011-1h16a1 1 0 011 1v10a1 1 0 01-1 1H4a1 1 0 01-1-1V7z"/>
                </svg>
              </div>
              <h1 className="text-white drop-shadow">InstallmentSys</h1>
            </div>
            <nav className="hidden md:flex gap-3 text-sm text-yellow-100/80 ml-8">
              <a href="#" className="hover:text-amber-200 transition-colors">Agent</a>
              <a href="#" className="hover:text-amber-200 transition-colors">Admin</a>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <button onClick={() => setDark(!dark)} className="p-2 rounded-lg hover:bg-white/10 transition-colors">
              {dark ? '☀️' : '🌙'}
            </button>
            <button className="p-2 rounded-lg hover:bg-white/10 transition-colors relative">
              🔔
              <span className="absolute top-1 right-1 w-2 h-2 bg-amber-300 rounded-full"></span>
            </button>

            <label
              htmlFor="profile-upload"
              className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-300 to-yellow-400 cursor-pointer ring-2 ring-amber-300 hover:ring-amber-200 transition-all overflow-hidden"
              title="Upload profile picture"
            >
              <img
                src={profilePic || '/installment_icon.png'}
                alt="Profile"
                className="w-full h-full object-cover"
                onError={(e) => { e.currentTarget.src = '/installment_icon.png'; }}
              />
            </label>
            <input
              id="profile-upload"
              type="file"
              accept="image/*"
              onChange={handlePicChange}
              className="hidden"
            />

            <div className="hidden sm:block text-right">
              <div className="text-sm font-medium text-white">{user.name}</div>
              <div className="text-xs text-yellow-100/80">{user.role}</div>
            </div>
            <button
              onClick={handleSignOut}
              className="px-3 py-1.5 bg-black/20 hover:bg-black/30 text-white rounded-lg text-sm transition-colors border border-transparent hover:border-amber-300"
            >
              Sign out
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}