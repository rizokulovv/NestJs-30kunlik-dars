import React, { useState, useEffect } from 'react';
import { Header } from '../header/Header';
import { Sidebar } from '../sidebar/Sidebar';
import { SearchModal } from './SearchModal';
import { TerminalLoader } from './TerminalLoader';

interface LayoutProps {
  children: React.ReactNode;
  hideSidebar?: boolean;
}

export const Layout: React.FC<LayoutProps> = ({ children, hideSidebar = false }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  // Global ⌘K / Ctrl+K shortcut to open the search modal.
  useEffect(() => {
    const handleShortcut = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  return (
    <div className="relative min-h-screen bg-slate-50 text-slate-900 dark:bg-[#040705] dark:text-slate-100">
      {/* Subtle dark-mode emerald ambient glow & CRT scanlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 hidden dark:block"
        style={{
          background:
            'radial-gradient(ellipse 80% 45% at 50% 0%, rgba(16, 185, 129, 0.08) 0%, transparent 70%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 hidden opacity-[0.022] dark:block"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, rgba(74, 222, 128, 0.7) 0px, rgba(74, 222, 128, 0.7) 1px, transparent 1px, transparent 3px)',
        }}
      />

      <Header
        onToggleSidebar={() => setSidebarOpen((v) => !v)}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <div className="relative z-10 mx-auto flex max-w-[1600px]">
        {!hideSidebar && (
          <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        )}
        <main className="relative min-w-0 flex-1 px-4 py-6 pb-24 sm:px-6 md:pb-8 lg:px-10 lg:py-8">
          <TerminalLoader />
          {children}
        </main>
      </div>

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
};
