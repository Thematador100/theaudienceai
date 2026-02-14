
"use client";

import React, { Suspense, lazy } from 'react';
import { AnalysisResult, Demographics, Psychographics, QuantitativeModel, EngineeringWedge } from '../types';

const DecisionDecompositionChart = lazy(() => import("./DecisionDecompositionChart"));
const AngleUpliftHeatmap = lazy(() => import("./AngleUpliftHeatmap"));

interface B2BAnalysisReportProps {
    analysis: AnalysisResult;
}

const EngineeringWedgeCard: React.FC<{ wedge: EngineeringWedge }> = ({ wedge }) => (
    <div className="bg-amber-900/10 border-2 border-amber-500/50 p-6 rounded-xl space-y-4">
        <div className="flex items-center space-x-3">
            <div className="bg-amber-500 p-2 rounded-lg text-black text-xl font-bold">🛠️</div>
            <h3 className="text-2xl font-bold text-amber-400">Primary Engineering Wedge</h3>
        </div>
        <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Tool Concept</h4>
            <p className="text-slate-100 text-lg font-semibold">{wedge.toolConcept}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="bg-slate-900 p-3 rounded-lg border border-slate-700">
                <h4 className="text-[10px] font-bold text-amber-500 uppercase mb-1">Preeminence Value</h4>
                <p className="text-slate-300 text-sm">{wedge.valueProp}</p>
            </div>
            <div className="bg-slate-900 p-3 rounded-lg border border-slate-700">
                <h4 className="text-[10px] font-bold text-amber-500 uppercase mb-1">Demonstration of Power</h4>
                <p className="text-slate-300 text-sm">{wedge.demonstrationOfPower}</p>
            </div>
        </div>
        <p className="text-xs text-slate-500 italic mt-2">"Engineering as Marketing" replaces cold outreach by solving a piece of the prospect's problem before the first conversation.</p>
    </div>
);

const B2BAnalysisReport: React.FC<B2BAnalysisReportProps> = ({ analysis }) => {
    const { sharedProfile } = analysis;
    const barData = (sharedProfile.dataVisualizationSuite?.decisionDecomposition ?? []).map(d => ({ label: d.label ?? "—", value: Number(d.value ?? 0) })).filter(d => Number.isFinite(d.value));
    const heatData = (sharedProfile.dataVisualizationSuite?.angleUplift ?? []).map(c => ({ segment: c.segment ?? "Unknown", angle: c.angle ?? "Unknown", uplift: Number(c.uplift ?? 0) })).filter(c => Number.isFinite(c.uplift));

    return (
        <div className="max-w-4xl mx-auto space-y-12 mb-12">
            <div className="bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-8 animate-fade-in">
                <div className="text-center">
                    <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-slate-100 to-slate-400">
                        Strategic Infiltration Brief
                    </h2>
                    <p className="text-slate-500 mt-2 uppercase tracking-widest text-sm font-bold">Jay Abraham Preeminence Protocol</p>
                </div>

                <div className="mt-10">
                    <EngineeringWedgeCard wedge={sharedProfile.engineeringWedge} />
                </div>

                <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="md:col-span-2 space-y-6">
                        <h3 className="text-xl font-bold text-slate-100">Executive Summary</h3>
                        <p className="text-slate-300 leading-relaxed">{sharedProfile.summary}</p>
                        
                        <div className="pt-6">
                            <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Psychological Drivers</h4>
                            <div className="space-y-4">
                                {sharedProfile.psychographics.motivations.map((m, i) => (
                                    <div key={i} className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                                        <p className="font-bold text-amber-400">{m.driver}</p>
                                        <p className="text-slate-400 text-xs mt-1">{m.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="bg-slate-950 p-6 rounded-xl border border-slate-800">
                            <h4 className="text-sm font-bold text-slate-100 mb-4">Target Geography</h4>
                            <div className="flex flex-wrap gap-2">
                                {sharedProfile.demographics.commonLocations.map(loc => (
                                    <span key={loc} className="text-xs bg-slate-800 text-slate-300 px-2 py-1 rounded border border-slate-700">{loc}</span>
                                ))}
                            </div>
                        </div>
                        <div className="bg-slate-950 p-6 rounded-xl border border-slate-800">
                            <h4 className="text-sm font-bold text-slate-100 mb-4">Core Industries</h4>
                            <ul className="text-xs text-slate-400 space-y-2">
                                {sharedProfile.commonIndustries.map(ind => <li key={ind}>• {ind}</li>)}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-8">
                <h3 className="text-2xl font-bold text-slate-100 mb-8 text-center">Decision Intelligence Suite</h3>
                <div className="space-y-12">
                    <div className="bg-slate-950 p-6 rounded-xl border border-slate-800">
                         <h4 className="text-sm font-bold text-amber-500 uppercase tracking-widest mb-6">Decision Decomposition (Factor Impact)</h4>
                         <div className="w-full h-80">
                            <Suspense fallback={<div className="animate-pulse bg-slate-800 h-full w-full rounded" />}>
                                {barData.length > 0 ? <DecisionDecompositionChart data={barData} /> : <div className="flex items-center justify-center h-full text-slate-600">Insufficient Data for Visualization</div>}
                            </Suspense>
                         </div>
                    </div>
                    <div className="bg-slate-950 p-6 rounded-xl border border-slate-800">
                         <h4 className="text-sm font-bold text-amber-500 uppercase tracking-widest mb-6">Angle Uplift Heatmap (Emotional Infiltration)</h4>
                         <div className="w-full h-80">
                            <Suspense fallback={<div className="animate-pulse bg-slate-800 h-full w-full rounded" />}>
                                 {heatData.length > 0 ? <AngleUpliftHeatmap data={heatData} /> : <div className="flex items-center justify-center h-full text-slate-600">Insufficient Data for Visualization</div>}
                             </Suspense>
                         </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default B2BAnalysisReport;
