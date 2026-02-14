
import React, { useState } from 'react';
import { LookalikeProspect } from '../types';

interface LeadCardProps {
    prospect: LookalikeProspect;
    isSelected: boolean;
    onToggleSelect: (fullName: string) => void;
    filter?: string;
    advancedFilter?: string;
}

const getHighlightedText = (text: string, filter?: string, advancedFilter?: string): { __html: string } => {
    const combinedFilter = `${filter || ''} ${advancedFilter || ''}`.trim();
    if (!combinedFilter) return { __html: text };
    const terms = combinedFilter.toLowerCase().match(/"[^"]+"|[\w']+/g)?.filter(t => t) || [];
    if (terms.length === 0) return { __html: text };
    const escaped = terms.map(t => t.replace(/"/g, '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const regex = new RegExp(`(${escaped.join('|')})`, 'gi');
    const highlighted = text.replace(regex, (match) => `<mark class="bg-amber-400/50 text-white px-0.5 rounded">${match}</mark>`);
    return { __html: highlighted };
};

const LeadCard: React.FC<LeadCardProps> = ({ prospect, isSelected, onToggleSelect, filter, advancedFilter }) => {
  const [showResearch, setShowResearch] = useState(false);
  
  return (
    <div className={`relative bg-slate-900 border ${isSelected ? 'border-amber-500 ring-1 ring-amber-500' : 'border-slate-700'} rounded-xl shadow-2xl p-6 flex flex-col space-y-4 transition-all duration-300 group`}>
      <input
        type="checkbox"
        className="absolute top-4 left-4 h-5 w-5 rounded bg-slate-700 border-slate-500 text-amber-500 focus:ring-amber-600 cursor-pointer z-10"
        checked={isSelected}
        onChange={() => onToggleSelect(prospect.fullName)}
      />
      
      <div className="pl-8">
        <h3 
          className="text-xl font-bold text-slate-100"
          dangerouslySetInnerHTML={getHighlightedText(prospect.fullName, filter, advancedFilter)}
        />
        <p className="text-slate-400 text-sm font-semibold uppercase tracking-wider mt-1" dangerouslySetInnerHTML={getHighlightedText(`${prospect.jobTitle} @ ${prospect.companyName}`, filter, advancedFilter)} />
      </div>

      <div className="bg-amber-500/10 border border-amber-500/30 p-4 rounded-lg">
        <h4 className="text-xs font-bold text-amber-400 uppercase mb-2 flex items-center">
            <span className="mr-2">⚡</span> Demonstration of Power
        </h4>
        <p className="text-slate-200 text-sm italic font-medium leading-relaxed">
            "{prospect.demonstrationOfPower}"
        </p>
      </div>

      <div className="p-3 bg-slate-950/50 rounded-lg border border-slate-800">
        <h4 className="text-[10px] font-bold text-slate-500 uppercase mb-1">Strategic Rationale</h4>
        <p className="text-slate-400 text-xs leading-relaxed">{prospect.rationale}</p>
      </div>

      <div className="pt-2">
        <button 
            onClick={() => setShowResearch(!showResearch)}
            className="w-full text-[10px] text-slate-500 hover:text-slate-300 transition uppercase font-bold tracking-widest text-center"
        >
            {showResearch ? 'Hide Intel' : 'Show Source Intelligence'}
        </button>
        
        {showResearch && (
            <div className="mt-4 space-y-2 animate-fade-in no-print">
                <a
                  href={`https://www.google.com/search?q=${encodeURIComponent(prospect.googleDorkQuery)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center space-x-2 bg-slate-800 hover:bg-slate-700 text-slate-300 py-2 px-3 rounded-md transition-colors text-xs font-bold border border-slate-600"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                  <span>Infiltrate via Google Intel</span>
                </a>
                 <a
                  href={`https://www.linkedin.com/search/results/people/?keywords=${encodeURIComponent(prospect.linkedinSearchQuery)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center space-x-2 bg-slate-800/50 hover:bg-slate-800 text-slate-400 py-2 px-3 rounded-md transition-colors text-xs border border-slate-700"
                >
                  <span>View Social Footprint (LinkedIn)</span>
                </a>
            </div>
        )}
      </div>
    </div>
  );
};

export default LeadCard;
