/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  Compass, 
  Users, 
  Milestone, 
  Cpu, 
  ListFilter, 
  Layers, 
  BookOpen, 
  Shield, 
  Printer, 
  Search, 
  ArrowRight, 
  Database, 
  CheckCircle2,
  FileText,
  Workflow,
  HelpCircle
} from 'lucide-react';
import { PRD_SECTIONS, PRDSection } from '../prd';

const iconMap: Record<string, React.ComponentType<any>> = {
  Compass,
  Users,
  Milestone,
  Cpu,
  ListFilter,
  Layers,
  BookOpen,
  Shield
};

export default function PRDViewer() {
  const [activeSectionId, setActiveSectionId] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [printSuccess, setPrintSuccess] = useState(false);

  const activeSection = useMemo(() => {
    return PRD_SECTIONS.find(s => s.id === activeSectionId) || PRD_SECTIONS[0];
  }, [activeSectionId]);

  // Search filter across all sections
  const filteredSections = useMemo(() => {
    if (!searchQuery.trim()) return PRD_SECTIONS;
    const query = searchQuery.toLowerCase();
    return PRD_SECTIONS.filter(s => 
      s.title.toLowerCase().includes(query) || 
      s.content.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const handlePrint = () => {
    setPrintSuccess(true);
    setTimeout(() => setPrintSuccess(false), 3000);
    // Simulate printing or saving PDF of PRD
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      const fullHtml = `
        <html>
          <head>
            <title>AC Maintenance Reminder - PRD Blueprint</title>
            <style>
              body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; line-height: 1.6; color: #333; padding: 40px; max-width: 800px; margin: 0 auto; }
              h1, h2, h3 { color: #0f172a; font-family: "Space Grotesk", sans-serif; margin-top: 24px; }
              table { width: 100%; border-collapse: collapse; margin: 16px 0; }
              th, td { border: 1px solid #e2e8f0; padding: 10px; text-align: left; }
              th { background-color: #f8fafc; }
              hr { border: 0; border-top: 1px solid #e2e8f0; margin: 24px 0; }
              .header { text-align: center; margin-bottom: 40px; border-bottom: 2px solid #0f172a; padding-bottom: 20px; }
            </style>
          </head>
          <body>
            <div class="header">
              <h1>AC Maintenance Reminder</h1>
              <p>Product Requirements Document (PRD) Blueprint</p>
              <small>Generated on: ${new Date().toLocaleDateString()}</small>
            </div>
            ${PRD_SECTIONS.map(s => `
              <h2>${s.title}</h2>
              <div>${s.content.replace(/\n/g, '<br/>').replace(/### /g, '<h3>').replace(/\*\*/g, '<b>').replace(/`/g, '')}</div>
              <hr/>
            `).join('')}
          </body>
        </html>
      `;
      printWindow.document.write(fullHtml);
      printWindow.document.close();
      printWindow.print();
    }
  };

  const parseMarkdown = (text: string) => {
    // Basic Markdown parser for preview rendering (Bold, lists, subheadings, tables)
    const lines = text.split('\n');
    let inTable = false;
    let tableHeaders: string[] = [];
    let tableRows: string[][] = [];

    return lines.map((line, idx) => {
      const trimmed = line.trim();

      // Table Row Parsing
      if (trimmed.startsWith('|')) {
        inTable = true;
        const parts = trimmed.split('|').map(p => p.trim()).filter((_, i, arr) => i > 0 && i < arr.length - 1);
        if (trimmed.includes('---')) {
          return null; // separator row, skip
        }
        if (tableHeaders.length === 0) {
          tableHeaders = parts;
          return null;
        } else {
          tableRows.push(parts);
          
          // If the next line is not a table row, render the table
          const nextLine = lines[idx + 1];
          if (!nextLine || !nextLine.trim().startsWith('|')) {
            const result = (
              <div key={`table-${idx}`} className="overflow-x-auto my-6 border border-slate-200 rounded-xl">
                <table className="min-w-full divide-y divide-slate-200">
                  <thead className="bg-slate-50">
                    <tr>
                      {tableHeaders.map((th, i) => (
                        <th key={i} className="px-4 py-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider font-display">
                          {th.replace(/\*\*/g, '')}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-slate-100">
                    {tableRows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-slate-50/50 transition-colors">
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="px-4 py-3 text-sm text-slate-600">
                            {cell.startsWith('**Must Have**') ? (
                              <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-medium bg-rose-50 text-rose-700 border border-rose-100">
                                Must Have
                              </span>
                            ) : cell.startsWith('**Should Have**') ? (
                              <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-medium bg-amber-50 text-amber-700 border border-amber-100">
                                Should Have
                              </span>
                            ) : cell.startsWith('**Could Have**') ? (
                              <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-medium bg-sky-50 text-sky-700 border border-sky-100">
                                Could Have
                              </span>
                            ) : cell.startsWith('**Won\'t Have**') ? (
                              <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-medium bg-slate-100 text-slate-700">
                                Won't Have
                              </span>
                            ) : cell.startsWith('**Critical**') ? (
                              <span className="font-semibold text-slate-800">{cell.replace(/\*\*/g, '')}</span>
                            ) : (
                              cell.replace(/\*\*/g, '')
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
            // Reset state
            tableHeaders = [];
            tableRows = [];
            inTable = false;
            return result;
          }
          return null;
        }
      }

      if (inTable) return null;

      // Subheadings
      if (trimmed.startsWith('###')) {
        return (
          <h3 key={idx} className="text-lg font-semibold text-slate-900 font-display mt-8 mb-3 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-600"></span>
            {trimmed.replace('###', '').trim()}
          </h3>
        );
      }
      if (trimmed.startsWith('##')) {
        return (
          <h2 key={idx} className="text-xl font-bold text-slate-900 font-display mt-10 mb-4 border-b border-slate-100 pb-2">
            {trimmed.replace('##', '').trim()}
          </h2>
        );
      }

      // Bullet points
      if (trimmed.startsWith('* ') || trimmed.startsWith('- ')) {
        const content = trimmed.substring(2);
        const parts = content.split('**');
        return (
          <ul key={idx} className="list-disc pl-5 my-1.5 space-y-1 text-slate-600">
            <li className="text-sm">
              {parts.map((part, pIdx) => pIdx % 2 === 1 ? <strong key={pIdx} className="font-semibold text-slate-800">{part}</strong> : part)}
            </li>
          </ul>
        );
      }

      // Numbered items
      if (/^\d+\.\s/.test(trimmed)) {
        const content = trimmed.replace(/^\d+\.\s/, '');
        const parts = content.split('**');
        return (
          <ol key={idx} className="list-decimal pl-5 my-1.5 space-y-1 text-slate-600">
            <li className="text-sm">
              {parts.map((part, pIdx) => pIdx % 2 === 1 ? <strong key={pIdx} className="font-semibold text-slate-800">{part}</strong> : part)}
            </li>
          </ol>
        );
      }

      // Empty spacing
      if (!trimmed) {
        return <div key={idx} className="h-3"></div>;
      }

      // General Paragraph text (parse bold markdown inline)
      const parts = line.split('**');
      return (
        <p key={idx} className="text-sm text-slate-600 leading-relaxed my-2">
          {parts.map((part, pIdx) => pIdx % 2 === 1 ? <strong key={pIdx} className="font-semibold text-slate-900">{part}</strong> : part)}
        </p>
      );
    });
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden flex flex-col md:flex-row h-[780px]" id="prd-root-container">
      {/* PRD Sidebar */}
      <div className="w-full md:w-80 bg-slate-50 border-r border-slate-100 p-6 flex flex-col h-full shrink-0">
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <FileText className="h-5 w-5 text-blue-600" />
            <span className="text-xs font-bold text-blue-600 uppercase tracking-widest font-mono">System Blueprint</span>
          </div>
          <h2 className="text-xl font-bold text-slate-900 font-display">PRD Specification</h2>
          <p className="text-xs text-slate-500 mt-1">Detailed Technical & Product requirements document</p>
        </div>

        {/* Search input */}
        <div className="relative mb-5">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search requirements..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-white rounded-xl text-xs border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder:text-slate-400"
          />
        </div>

        {/* Chapters list */}
        <div className="space-y-1 overflow-y-auto flex-1 pr-1">
          {filteredSections.map((section) => {
            const IconComponent = iconMap[section.icon] || HelpCircle;
            const isSelected = section.id === activeSectionId;
            return (
              <button
                key={section.id}
                onClick={() => setActiveSectionId(section.id)}
                id={`prd-sidebar-btn-${section.id}`}
                className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-left transition-all group ${
                  isSelected 
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/10 font-medium' 
                    : 'text-slate-600 hover:bg-slate-200/50 hover:text-slate-900'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <IconComponent className={`h-4 w-4 shrink-0 ${isSelected ? 'text-white' : 'text-slate-400 group-hover:text-slate-600'}`} />
                  <span className="text-xs font-sans truncate">{section.title}</span>
                </div>
                <ArrowRight className={`h-3 w-3 shrink-0 transition-transform ${isSelected ? 'text-white translate-x-0.5' : 'text-slate-300 group-hover:translate-x-0.5'}`} />
              </button>
            );
          })}
          {filteredSections.length === 0 && (
            <div className="text-center py-8">
              <p className="text-xs text-slate-400 font-sans">No sections match your search</p>
            </div>
          )}
        </div>

        {/* Print/Export PDF simulation button */}
        <div className="pt-4 border-t border-slate-200/60 mt-auto">
          <button
            onClick={handlePrint}
            id="prd-export-btn"
            className={`w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium transition-all ${
              printSuccess 
                ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/10' 
                : 'bg-slate-900 text-white hover:bg-slate-800 shadow-md shadow-slate-950/10'
            }`}
          >
            {printSuccess ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>PDF Blueprint Opened!</span>
              </>
            ) : (
              <>
                <Printer className="h-3.5 w-3.5" />
                <span>Print/Export Full PRD</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* PRD Content Body */}
      <div className="flex-1 bg-white p-8 md:p-10 overflow-y-auto h-full flex flex-col">
        {/* Top visual accent card */}
        <div className="mb-6 p-4 bg-blue-50/50 rounded-2xl border border-blue-100/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="bg-blue-600 p-2.5 rounded-xl text-white">
              <Workflow className="h-4 w-4" />
            </div>
            <div>
              <span className="text-xs font-bold text-blue-600 font-mono tracking-wider uppercase">Active Phase</span>
              <h4 className="text-sm font-semibold text-slate-800">Fulfilling Phase 1: Core Catalog & Local Reminders</h4>
            </div>
          </div>
          <span className="self-start sm:self-auto inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800">
            Ready for Implementation
          </span>
        </div>

        {/* Title and breadcrumb */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-900 font-display tracking-tight flex items-center gap-2">
            {activeSection.title}
          </h1>
          <p className="text-xs text-slate-400 mt-1 font-mono">Blueprint Section Reference: prd/{activeSection.id}</p>
        </div>

        {/* Rendered content */}
        <div className="flex-1 text-slate-700 pr-1 select-text">
          {parseMarkdown(activeSection.content)}
        </div>
      </div>
    </div>
  );
}
