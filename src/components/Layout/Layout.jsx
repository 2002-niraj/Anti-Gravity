import React from 'react';
import { Zap, Sun, Moon } from 'lucide-react';

const Layout = ({ children, theme, toggleTheme }) => {
    return (
        <div className="min-h-screen bg-slate-50 dark:bg-zinc-950 flex flex-col font-sans transition-colors duration-300">
            {/* Navbar */}
            <header className="bg-white dark:bg-zinc-900 border-b border-slate-200 dark:border-zinc-800 sticky top-0 z-10 transition-colors duration-300">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                        <div className="bg-blue-600 dark:bg-indigo-600 p-1.5 rounded-lg transition-colors">
                            <Zap className="text-white" size={20} />
                        </div>
                        <span className="text-xl font-bold text-slate-800 dark:text-white tracking-tight">JSON to Toon</span>
                    </div>
                    <nav className="flex items-center space-x-6">
                        <button
                            onClick={toggleTheme}
                            className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-indigo-400 transition-colors"
                        >
                            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                        </button>
                        <a href="#" className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-indigo-400 text-sm font-medium transition-colors">Documentation</a>
                    </nav>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-grow">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    {children}
                </div>
            </main>

            {/* Footer */}
            <footer className="bg-white dark:bg-zinc-900 border-t border-slate-200 dark:border-zinc-800 py-6 transition-colors duration-300">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
                    <p className="text-slate-400 dark:text-slate-500 text-sm">© 2025 JSON to Toon. All rights reserved.</p>
                    <div className="flex space-x-4">
                        <a href="#" className="text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300 text-sm transition-colors">Privacy</a>
                        <a href="#" className="text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300 text-sm transition-colors">Terms</a>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
