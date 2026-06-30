/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Snowflake, 
  FileText, 
  LayoutDashboard, 
  BookOpen, 
  CheckCircle2, 
  SlidersHorizontal,
  ChevronRight,
  Printer
} from 'lucide-react';
import Dashboard from './components/Dashboard';
import PRDViewer from './components/PRDViewer';

export default function App() {
  const [currentView, setCurrentView] = useState<'prototype' | 'prd'>('prototype');

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-blue-600/10 selection:text-blue-900" id="main-app-container">
      
      {/* Top Professional Header Navigation */}
      <header className="border-b border-slate-100 bg-white/80 backdrop-blur-md sticky top-0 z-40 px-4 md:px-8 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Brand */}
        <div className="flex items-center gap-2.5">
          <div className="bg-gradient-to-tr from-blue-600 to-cyan-400 p-2 rounded-xl text-white shadow-lg shadow-blue-500/10">
            <Snowflake className="h-5 w-5 animate-spin" style={{ animationDuration: '10s' }} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest font-mono">HVAC Lifecycle Suite</span>
            </div>
            <h1 className="text-md font-bold text-slate-900 tracking-tight font-display">AC Maintenance Reminder</h1>
          </div>
        </div>

        {/* View Toggle Controller */}
        <div className="flex items-center gap-1.5 bg-slate-100/80 p-1.5 rounded-2xl border border-slate-200">
          <button
            onClick={() => setCurrentView('prototype')}
            id="view-toggle-prototype-btn"
            className={`flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              currentView === 'prototype' 
                ? 'bg-white text-slate-950 shadow-xs border border-slate-200' 
                : 'text-slate-500 hover:text-slate-900 hover:bg-white/60'
            }`}
          >
            <LayoutDashboard className="h-3.5 w-3.5" />
            <span>Interactive App Prototype</span>
          </button>
          
          <button
            onClick={() => setCurrentView('prd')}
            id="view-toggle-prd-btn"
            className={`flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              currentView === 'prd' 
                ? 'bg-white text-slate-950 shadow-xs border border-slate-200' 
                : 'text-slate-500 hover:text-slate-900 hover:bg-white/60'
            }`}
          >
            <FileText className="h-3.5 w-3.5" />
            <span>PRD Technical Blueprint</span>
          </button>
        </div>

        {/* Action helper */}
        <div className="hidden lg:flex items-center gap-2.5">
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-100">
            Status: Live Demonstration
          </span>
        </div>

      </header>

      {/* Main Container Stage */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 lg:p-8 flex flex-col justify-center">
        {currentView === 'prototype' ? (
          <div className="animate-fadeIn transition-opacity duration-300">
            {/* Context message to help navigate */}
            <div className="mb-4 p-3.5 bg-blue-50/40 border border-blue-100/50 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-600">
              <div className="flex items-center gap-2">
                <span className="p-1 bg-blue-500/10 rounded-lg text-blue-600">
                  <BookOpen className="h-3.5 w-3.5" />
                </span>
                <span>This interactive prototype simulates the fully-featured product requirements. Add units, customize timers, log tasks, and try different roles!</span>
              </div>
              <button 
                onClick={() => setCurrentView('prd')}
                className="text-blue-600 hover:underline flex items-center gap-0.5 font-semibold text-[11px] self-start sm:self-auto shrink-0"
              >
                <span>Read technical specs</span>
                <ChevronRight className="h-3 w-3" />
              </button>
            </div>
            
            <Dashboard />
          </div>
        ) : (
          <div className="animate-fadeIn transition-opacity duration-300">
            {/* Context message to help navigate */}
            <div className="mb-4 p-3.5 bg-blue-50/40 border border-blue-100/50 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-600">
              <div className="flex items-center gap-2">
                <span className="p-1 bg-blue-500/10 rounded-lg text-blue-600">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                </span>
                <span>Exploring the full Product Requirements Document. Perfect for developers, design review, or client exports.</span>
              </div>
              <button 
                onClick={() => setCurrentView('prototype')}
                className="text-blue-600 hover:underline flex items-center gap-0.5 font-semibold text-[11px] self-start sm:self-auto shrink-0"
              >
                <span>Return to active app</span>
                <ChevronRight className="h-3 w-3" />
              </button>
            </div>
            
            <PRDViewer />
          </div>
        )}
      </main>

      {/* Humble, visually polished footer */}
      <footer className="py-4 border-t border-slate-100 text-center text-[10px] text-slate-400 font-mono mt-auto shrink-0">
        <p>AC Maintenance Reminder • Crafted to Product Requirement Specs</p>
      </footer>

    </div>
  );
}
