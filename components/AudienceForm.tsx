import React, { useState, useRef, useEffect, useCallback } from 'react';
import { StrategicBrief } from '../types';

interface AudienceFormProps {
  onGenerate: (brief: StrategicBrief) => void;
  isLoading: boolean;
  searchHistory: StrategicBrief[];
  isTurboMode: boolean;
  setIsTurboMode: (isTurbo: boolean) => void;
  analysisType: StrategicBrief['analysisType'];
  setAnalysisType: (type: StrategicBrief['analysisType']) => void;
  briefToLoad: StrategicBrief | null;
}

const getBriefDescription = (brief: StrategicBrief): string => {
    switch (brief.analysisType) {
        case 'b2b':
            const detail = brief.industry || brief.contextualUrl || (brief.prospectList ? 'a customer list' : '');
            return `B2B ${brief.goal === 'expand' ? 'Expansion' : 'Discovery'}: ${detail || 'analysis'}`;
        case 'b2c':
            return `B2C Discovery: ${brief.productCategory || 'analysis'}`;
        case 'b2cDecon':
            return `B2C Decon: ${brief.passionsAndHobbies || 'analysis'}`;
        case 'starvingCrowd':
            return `Aspirin Finder: ${brief.areaOfInterest || 'analysis'}`;
        case 'competitiveDisplacement':
            return `Comp. Displacement: ${brief.contextualUrl}`;
        case 'aiVentureArchitect':
            return `AI Venture Architect: ${brief.businessConcept?.substring(0, 30)}...`;
        case 'videoStrategy':
             return `Video Strategy: ${brief.serviceDescription?.substring(0, 30)}...`;
        case 'veoVideo':
             return `VEO Video Generation`;
        case 'dominanceBlueprint':
            return `Dominance Blueprint: ${brief.businessConcept?.substring(0, 30)}...`;
        case 'alphaSignal':
            return `Alpha Signal: ${brief.revenueTarget} in ${brief.timeframe}`;
        case 'chimericAgent':
            return `Chimeric Agent: ${brief.subjectProfile?.substring(0, 30)}...`;
        case 'loneWolf':
            return `Lone Wolf Protocol`;
        case 'b2bPlaybook':
            return `${brief.playbookType?.toUpperCase()} Playbook: ${brief.discoveryHypothesis?.substring(0, 30)}...`;
        case 'gatekeeperBypass':
            return `Gatekeeper Bypass: ${brief.opportunityDescription?.substring(0, 30)}...`;
        case 'cashflowProtocol':
            return `Rapid Cashflow: ${brief.coreSkill || 'analysis'}`;
        case 'realEstateAlpha':
            return `Real Estate Alpha: ${brief.realEstateNiche}`;
        case 'imageFoundry':
            return `Image Foundry: ${brief.prompt?.substring(0, 30)}...`;
        case 'salesCopilot':
            return `AI Sales Co-pilot: ${brief.prospectObjection?.substring(0, 30)}...`;
        case 'sovereignEngine':
            return `Sovereign Engine: ${brief.workflowDescription?.substring(0, 30)}...`;
        case 'archimedesProtocol':
            return `Archimedes Protocol: Master Gamelan`;
        case 'aiVideoFoundry':
            return `AI Video Foundry: ${brief.script?.substring(0, 30)}...`;
        case 'edgarAnomaly':
            return `EDGAR Scan: ${brief.companyIdentifier}`;
        default:
            return `${brief.analysisType} analysis`;
    }
};

const ModuleButton: React.FC<{
    type: StrategicBrief['analysisType'];
    currentType: StrategicBrief['analysisType'];
    onClick: (type: StrategicBrief['analysisType']) => void;
    color: string;
    children: React.ReactNode;
}> = ({ type, currentType, onClick, color, children }) => {
    const isActive = currentType === type;
    const colorClasses = {
        fuchsia: 'bg-fuchsia-600 border-fuchsia-500 ring-fuchsia-500',
        red: 'bg-red-600 border-red-500 ring-red-500',
        orange: 'bg-orange-600 border-orange-500 ring-orange-500',
        amber: 'bg-amber-500 border-amber-500 ring-amber-500',
        teal: 'bg-teal-600 border-teal-500 ring-teal-500',
        green: 'bg-green-600 border-green-500 ring-green-500',
        indigo: 'bg-indigo-600 border-indigo-500 ring-indigo-500',
        purple: 'bg-purple-600 border-purple-500 ring-purple-500',
        blue: 'bg-blue-600 border-blue-500 ring-blue-500',
        sky: 'bg-sky-600 border-sky-500 ring-sky-500',
    };
    
    const activeClass = `${colorClasses[color as keyof typeof colorClasses] || colorClasses.indigo} text-white ring-2 z-10`;
    const inactiveClass = 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700';

    return (
        <button
            type="button"
            onClick={() => onClick(type)}
            className={`w-full py-2 px-2 text-xs sm:text-sm font-medium rounded-md transition border ${isActive ? activeClass : inactiveClass}`}
        >
            {children}
        </button>
    );
};


const AudienceForm: React.FC<AudienceFormProps> = ({ onGenerate, isLoading, searchHistory, isTurboMode, setIsTurboMode, analysisType, setAnalysisType, briefToLoad }) => {
  const [goal, setGoal] = useState<'discover' | 'expand'>('discover');
  
  const [contextualUrl, setContextualUrl] = useState('');
  const [b2bBrief, setB2bBrief] = useState({ industry: '', prospectList: '' });
  const [b2bCompetitorUrl, setB2bCompetitorUrl] = useState('');
  const [b2cBrief, setB2cBrief] = useState<{
      productCategory: string;
      influentialBrands: string;
      customerPersonas: string;
      competitorBrands: string;
      definingInterests: string;
      passionsAndHobbies: string;
      influencersTheyTrust: string;
      knownB2CTriggers: { trigger: string; implication: string; }[];
  }>({ 
      productCategory: '', 
      influentialBrands: '', 
      customerPersonas: '', 
      competitorBrands: '',
      definingInterests: '',
      passionsAndHobbies: '',
      influencersTheyTrust: '',
      knownB2CTriggers: []
  });
  const [currentTrigger, setCurrentTrigger] = useState({ trigger: '', implication: '' });
  const [starvingCrowdBrief, setStarvingCrowdBrief] = useState({ areaOfInterest: '', targetDemographic: '' });
  const [competitiveDisplacementBrief, setCompetitiveDisplacementBrief] = useState({ contextualUrl: ''});
  const [videoStrategyBrief, setVideoStrategyBrief] = useState({ serviceDescription: ''});
  const [aiVentureArchitectBrief, setAiVentureArchitectBrief] = useState({ businessConcept: '' });
  const [dominanceBlueprintBrief, setDominanceBlueprintBrief] = useState({ businessConcept: '', competitorUrl: '' });
  const [alphaSignalBrief, setAlphaSignalBrief] = useState({ revenueTarget: '', timeframe: '', areaOfInterest: '' });
  const [chimericAgentBrief, setChimericAgentBrief] = useState({ subjectProfile: '' });
  const [playbookBrief, setPlaybookBrief] = useState({ discoveryHypothesis: '', playbookType: 'b2b' as 'b2b' | 'b2c' });
  const [gatekeeperBypassBrief, setGatekeeperBypassBrief] = useState({ opportunityDescription: '' });
  const [cashflowProtocolBrief, setCashflowProtocolBrief] = useState({ coreSkill: '' });
  const [realEstateAlphaBrief, setRealEstateAlphaBrief] = useState<Pick<StrategicBrief, 'realEstateNiche' | 'customInfluences' | 'businessConcept' | 'uploadedData'>>({ realEstateNiche: 'taxDeeds', customInfluences: '', businessConcept: '', uploadedData: '' });
  const [imageFoundryBrief, setImageFoundryBrief] = useState({ prompt: '' });
  const [aiVideoFoundryBrief, setAIVideoFoundryBrief] = useState({ script: '' });
  const [salesCopilotBrief, setSalesCopilotBrief] = useState({ salesContext: '', prospectObjection: '' });
  const [sovereignEngineBrief, setSovereignEngineBrief] = useState({ workflowDescription: '', initialInput: '' });
  const [edgarBrief, setEdgarBrief] = useState({ companyIdentifier: '' });
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const realEstateFileInputRef = useRef<HTMLInputElement>(null);

  const populateFormFromBrief = useCallback((brief: StrategicBrief) => {
    setAnalysisType(brief.analysisType);
    setGoal(brief.goal || 'discover');
    setContextualUrl(brief.contextualUrl || '');
    setB2bBrief({
        industry: brief.industry || '',
        prospectList: brief.prospectList || ''
    });
    setB2bCompetitorUrl(brief.competitorUrl || '');
    setB2cBrief({
        productCategory: brief.productCategory || '',
        influentialBrands: brief.influentialBrands || '',
        customerPersonas: brief.customerPersonas || '',
        competitorBrands: brief.competitorBrands || '',
        definingInterests: brief.definingInterests || '',
        passionsAndHobbies: brief.passionsAndHobbies || '',
        influencersTheyTrust: brief.influencersTheyTrust || '',
        knownB2CTriggers: brief.knownB2CTriggers || []
    });
    setStarvingCrowdBrief({
        areaOfInterest: brief.areaOfInterest || '',
        targetDemographic: brief.targetDemographic || ''
    });
    setCompetitiveDisplacementBrief({
        contextualUrl: brief.contextualUrl || ''
    });
     setVideoStrategyBrief({
        serviceDescription: brief.serviceDescription || ''
    });
    setAiVentureArchitectBrief({
        businessConcept: brief.businessConcept || ''
    });
    setDominanceBlueprintBrief({
        businessConcept: brief.businessConcept || '',
        competitorUrl: brief.competitorUrl || ''
    });
    setAlphaSignalBrief({
        revenueTarget: brief.revenueTarget || '',
        timeframe: brief.timeframe || '',
        areaOfInterest: brief.areaOfInterest || ''
    });
    setChimericAgentBrief({
        subjectProfile: brief.subjectProfile || ''
    });
    setPlaybookBrief({
        discoveryHypothesis: brief.discoveryHypothesis || '',
        playbookType: brief.playbookType || 'b2b'
    });
    setGatekeeperBypassBrief({
        opportunityDescription: brief.opportunityDescription || ''
    });
    setCashflowProtocolBrief({
        coreSkill: brief.coreSkill || ''
    });
    setRealEstateAlphaBrief({
        realEstateNiche: brief.realEstateNiche || 'taxDeeds',
        customInfluences: brief.customInfluences || '',
        businessConcept: brief.businessConcept || '',
        uploadedData: brief.uploadedData || ''
    });
    setImageFoundryBrief({
        prompt: brief.prompt || ''
    });
    setAIVideoFoundryBrief({
        script: brief.script || ''
    });
    setSalesCopilotBrief({
        salesContext: brief.salesContext || '',
        prospectObjection: brief.prospectObjection || ''
    });
    setSovereignEngineBrief({
        workflowDescription: brief.workflowDescription || '',
        initialInput: brief.initialInput || ''
    });
    setEdgarBrief({
        companyIdentifier: brief.companyIdentifier || ''
    });
  }, [setAnalysisType]);
  
  useEffect(() => {
    if (briefToLoad) {
      populateFormFromBrief(briefToLoad);
    }
  }, [briefToLoad, populateFormFromBrief]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const content = e.target?.result as string;
        setB2bBrief(prev => ({ ...prev, prospectList: content }));
      };
      reader.readAsText(file);
    }
  };
  
   const handleRealEstateFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const content = e.target?.result as string;
        setRealEstateAlphaBrief(prev => ({ ...prev, uploadedData: content }));
      };
      reader.readAsText(file);
    }
  };


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let brief: StrategicBrief = { analysisType };
    switch (analysisType) {
        case 'b2b':
            brief = { ...brief, goal, industry: b2bBrief.industry, prospectList: b2bBrief.prospectList, contextualUrl, competitorUrl: b2bCompetitorUrl };
            break;
        case 'b2c':
            brief = { ...brief, ...b2cBrief };
            break;
        case 'b2cDecon':
            brief = { ...brief, passionsAndHobbies: b2cBrief.passionsAndHobbies, productCategory: b2cBrief.productCategory };
            break;
        case 'starvingCrowd':
            brief = { ...brief, ...starvingCrowdBrief, contextualUrl };
            break;
        case 'competitiveDisplacement':
            brief = { ...brief, contextualUrl: competitiveDisplacementBrief.contextualUrl };
            break;
        case 'videoStrategy':
            brief = { ...brief, ...videoStrategyBrief };
            break;
        case 'aiVentureArchitect':
            brief = { ...brief, ...aiVentureArchitectBrief };
            break;
        case 'dominanceBlueprint':
            brief = { ...brief, ...dominanceBlueprintBrief };
            break;
        case 'alphaSignal':
            brief = { ...brief, ...alphaSignalBrief };
            break;
        case 'chimericAgent':
            brief = { ...brief, ...chimericAgentBrief };
            break;
        case 'loneWolf':
            brief = { ...brief };
            break;
        case 'b2bPlaybook':
            brief = { ...brief, ...playbookBrief };
            break;
        case 'gatekeeperBypass':
            brief = { ...brief, ...gatekeeperBypassBrief };
            break;
        case 'cashflowProtocol':
            brief = { ...brief, ...cashflowProtocolBrief };
            break;
        case 'realEstateAlpha':
            brief = { ...brief, ...realEstateAlphaBrief };
            break;
        case 'imageFoundry':
            brief = { ...brief, ...imageFoundryBrief };
            break;
        case 'salesCopilot':
            brief = { ...brief, ...salesCopilotBrief };
            break;
        case 'sovereignEngine':
            brief = { ...brief, ...sovereignEngineBrief };
            break;
         case 'archimedesProtocol':
            brief = { ...brief };
            break;
        case 'aiVideoFoundry':
            brief = { ...brief, ...aiVideoFoundryBrief };
            break;
        case 'edgarAnomaly':
            brief = { ...brief, ...edgarBrief };
            break;
    }
    onGenerate(brief);
  };
  
    const handleAddTrigger = () => {
        if (currentTrigger.trigger.trim() && currentTrigger.implication.trim()) {
            setB2cBrief(prev => ({...prev, knownB2CTriggers: [...prev.knownB2CTriggers, currentTrigger]}));
            setCurrentTrigger({ trigger: '', implication: '' });
        }
    };

    const handleRemoveTrigger = (index: number) => {
        setB2cBrief(prev => ({...prev, knownB2CTriggers: prev.knownB2CTriggers.filter((_, i) => i !== index)}));
    };
    
    return (
        <div className="bg-slate-900/50 rounded-xl border border-slate-700 shadow-2xl p-4 sm:p-8">
            <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-slate-100">AI Strategy Core</h2>
                <p className="text-slate-400 mt-1">Select your mission objective.</p>
            </div>

            <div className="space-y-6 mb-6">
                <div>
                    <h3 className="text-sm font-semibold text-slate-400 mb-2 border-b border-slate-700 pb-1">Core Strategy & Prospecting</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        <ModuleButton type="b2b" currentType={analysisType} onClick={setAnalysisType} color="blue">B2B Discovery</ModuleButton>
                        <ModuleButton type="b2c" currentType={analysisType} onClick={setAnalysisType} color="blue">B2C Discovery</ModuleButton>
                        <ModuleButton type="b2cDecon" currentType={analysisType} onClick={setAnalysisType} color="blue">B2C Decon</ModuleButton>
                        <ModuleButton type="competitiveDisplacement" currentType={analysisType} onClick={setAnalysisType} color="purple">Comp. Displacement</ModuleButton>
                        <ModuleButton type="edgarAnomaly" currentType={analysisType} onClick={setAnalysisType} color="blue">EDGAR Scan</ModuleButton>
                         <ModuleButton type="salesCopilot" currentType={analysisType} onClick={setAnalysisType} color="red">Sales Co-pilot</ModuleButton>
                    </div>
                </div>
                 <div>
                    <h3 className="text-sm font-semibold text-slate-400 mb-2 border-b border-slate-700 pb-1">Venture & Opportunity Crafting</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        <ModuleButton type="starvingCrowd" currentType={analysisType} onClick={setAnalysisType} color="red">Aspirin Finder</ModuleButton>
                        <ModuleButton type="aiVentureArchitect" currentType={analysisType} onClick={setAnalysisType} color="indigo">Venture Architect</ModuleButton>
                        <ModuleButton type="dominanceBlueprint" currentType={analysisType} onClick={setAnalysisType} color="amber">Dominance Blueprint</ModuleButton>
                        <ModuleButton type="b2bPlaybook" currentType={analysisType} onClick={setAnalysisType} color="teal">Billionaire Playbook</ModuleButton>
                    </div>
                </div>
                 <div>
                    <h3 className="text-sm font-semibold text-slate-400 mb-2 border-b border-slate-700 pb-1">Rapid Monetization & Sales</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                         <ModuleButton type="cashflowProtocol" currentType={analysisType} onClick={setAnalysisType} color="green">48-Hr Cashflow</ModuleButton>
                        <ModuleButton type="alphaSignal" currentType={analysisType} onClick={setAnalysisType} color="red">Alpha Signal</ModuleButton>
                        <ModuleButton type="loneWolf" currentType={analysisType} onClick={setAnalysisType} color="orange">Lone Wolf</ModuleButton>
                        <ModuleButton type="gatekeeperBypass" currentType={analysisType} onClick={setAnalysisType} color="sky">Gatekeeper Bypass</ModuleButton>
                    </div>
                </div>
                 <div>
                    <h3 className="text-sm font-semibold text-slate-400 mb-2 border-b border-slate-700 pb-1">Creative & Video Foundry</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                         <ModuleButton type="videoStrategy" currentType={analysisType} onClick={setAnalysisType} color="purple">Video Strategy</ModuleButton>
                        <ModuleButton type="veoVideo" currentType={analysisType} onClick={setAnalysisType} color="purple">VEO Video</ModuleButton>
                        <ModuleButton type="imageFoundry" currentType={analysisType} onClick={setAnalysisType} color="indigo">Image Foundry</ModuleButton>
                        <ModuleButton type="aiVideoFoundry" currentType={analysisType} onClick={setAnalysisType} color="indigo">AI Video Foundry</ModuleButton>
                    </div>
                </div>
                 <div>
                    <h3 className="text-sm font-semibold text-slate-400 mb-2 border-b border-slate-700 pb-1">Advanced Protocols & Intel</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        <ModuleButton type="realEstateAlpha" currentType={analysisType} onClick={setAnalysisType} color="amber">Real Estate Alpha</ModuleButton>
                        <ModuleButton type="chimericAgent" currentType={analysisType} onClick={setAnalysisType} color="fuchsia">Chimeric Agent</ModuleButton>
                        <ModuleButton type="archimedesProtocol" currentType={analysisType} onClick={setAnalysisType} color="amber">Archimedes Protocol</ModuleButton>
                        <ModuleButton type="sovereignEngine" currentType={analysisType} onClick={setAnalysisType} color="red">Sovereign Engine</ModuleButton>
                    </div>
                </div>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">

                {analysisType === 'b2b' && (
                     <div className="animate-fade-in space-y-4 p-4 border border-blue-500/50 rounded-lg bg-blue-900/10">
                        <div className="flex rounded-md shadow-sm">
                           <button type="button" onClick={() => setGoal('discover')} className={`flex-1 py-2 px-4 text-sm font-medium rounded-l-md transition ${goal === 'discover' ? 'bg-blue-600 text-white z-10 ring-1 ring-blue-500' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Discover New Audiences</button>
                           <button type="button" onClick={() => setGoal('expand')} className={`flex-1 py-2 px-4 text-sm font-medium rounded-r-md transition ${goal === 'expand' ? 'bg-blue-600 text-white z-10 ring-1 ring-blue-500' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>Expand on Existing</button>
                        </div>
                        
                        {goal === 'discover' && (
                            <div className="animate-fade-in space-y-4">
                                <div>
                                    <label htmlFor="industry" className="block text-sm font-medium text-slate-300 mb-2">Target Industry</label>
                                    <input type="text" id="industry" value={b2bBrief.industry} onChange={e => setB2bBrief({...b2bBrief, industry: e.target.value})} className="w-full bg-slate-800 border border-slate-600 rounded-md p-2 text-sm" placeholder="e.g., B2B SaaS for HR" />
                                </div>
                                <div>
                                    <label htmlFor="contextualUrl-b2b-discover" className="block text-sm font-medium text-slate-300 mb-2">Your Company Website (for context)</label>
                                    <input type="url" id="contextualUrl-b2b-discover" value={contextualUrl} onChange={e => setContextualUrl(e.target.value)} className="w-full bg-slate-800 border border-slate-600 rounded-md p-2 text-sm" placeholder="https://example.com" />
                                </div>
                                 <div>
                                    <label htmlFor="competitorUrl-b2b-discover" className="block text-sm font-medium text-slate-300 mb-2">A Competitor's Website (Optional)</label>
                                    <input type="url" id="competitorUrl-b2b-discover" value={b2bCompetitorUrl} onChange={e => setB2bCompetitorUrl(e.target.value)} className="w-full bg-slate-800 border border-slate-600 rounded-md p-2 text-sm" placeholder="https://competitor.com" />
                                </div>
                            </div>
                        )}
                        
                        {goal === 'expand' && (
                            <div className="animate-fade-in space-y-4">
                                <p className="text-xs text-slate-400">Provide a list of your best customers ("Golden Customers") to generate a detailed Ideal Customer Profile and find lookalike prospects.</p>
                                <div>
                                    <label htmlFor="prospectList" className="block text-sm font-medium text-slate-300 mb-2">"Golden Customer" List</label>
                                    <textarea id="prospectList" rows={5} value={b2bBrief.prospectList} onChange={e => setB2bBrief({...b2bBrief, prospectList: e.target.value})} className="w-full bg-slate-800 border border-slate-600 rounded-md p-2 text-sm" placeholder="Paste a list of names, titles, and companies..."></textarea>
                                </div>
                                <div className="text-center">
                                    <span className="text-xs text-slate-500">OR</span>
                                </div>
                                <div>
                                    <button type="button" onClick={() => fileInputRef.current?.click()} className="w-full text-sm text-blue-400 hover:underline">Upload a .txt or .csv file</button>
                                    <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept=".txt,.csv" />
                                </div>
                            </div>
                        )}
                    </div>
                )}
                
                 {analysisType === 'edgarAnomaly' && (
                     <div className="animate-fade-in space-y-4 p-4 border border-blue-500/50 rounded-lg bg-blue-900/10">
                        <div>
                           <label htmlFor="companyIdentifier" className="block text-sm font-medium text-slate-300 mb-2">Company Name or Ticker Symbol</label>
                           <input type="text" id="companyIdentifier" value={edgarBrief.companyIdentifier} onChange={e => setEdgarBrief({ companyIdentifier: e.target.value })} className="w-full bg-slate-800 border border-slate-600 rounded-md p-2 text-sm" placeholder="e.g., TSLA, Apple Inc." />
                           <p className="text-xs text-slate-400 mt-2">The AI will use Google Search to find recent SEC EDGAR filings for this entity and scan for anomalies.</p>
                        </div>
                    </div>
                )}
                
                 {analysisType === 'b2c' && (
                     <div className="animate-fade-in space-y-4 p-4 border border-blue-500/50 rounded-lg bg-blue-900/10">
                        <div>
                           <label htmlFor="passionsAndHobbies" className="block text-sm font-medium text-slate-300 mb-2">Passions & Hobbies</label>
                           <input type="text" id="passionsAndHobbies" value={b2cBrief.passionsAndHobbies} onChange={e => setB2cBrief({...b2cBrief, passionsAndHobbies: e.target.value})} className="w-full bg-slate-800 border border-slate-600 rounded-md p-2 text-sm" placeholder="e.g., biohacking, longevity, nootropics" />
                        </div>
                        <div>
                           <label htmlFor="productCategory" className="block text-sm font-medium text-slate-300 mb-2">Product Category (Optional)</label>
                           <input type="text" id="productCategory" value={b2cBrief.productCategory} onChange={e => setB2cBrief({...b2cBrief, productCategory: e.target.value})} className="w-full bg-slate-800 border border-slate-600 rounded-md p-2 text-sm" placeholder="e.g., premium supplements" />
                        </div>
                         <div>
                           <label htmlFor="competitorBrands" className="block text-sm font-medium text-slate-300 mb-2">Competitor Brands (Optional)</label>
                           <input type="text" id="competitorBrands" value={b2cBrief.competitorBrands} onChange={e => setB2cBrief({...b2cBrief, competitorBrands: e.target.value})} className="w-full bg-slate-800 border border-slate-600 rounded-md p-2 text-sm" placeholder="e.g., athletic greens, onnit" />
                        </div>
                    </div>
                )}

                {analysisType === 'b2cDecon' && (
                    <div className="animate-fade-in space-y-4 p-4 border border-blue-500/50 rounded-lg bg-blue-900/10">
                        <div>
                            <label htmlFor="decon-passions" className="block text-sm font-medium text-slate-300 mb-2">Core Passion / Interest</label>
                            <input type="text" id="decon-passions" value={b2cBrief.passionsAndHobbies} onChange={e => setB2cBrief({...b2cBrief, passionsAndHobbies: e.target.value})} className="w-full bg-slate-800 border border-slate-600 rounded-md p-2 text-sm" placeholder="e.g., vintage watch collecting" />
                        </div>
                        <div>
                            <label htmlFor="decon-product" className="block text-sm font-medium text-slate-300 mb-2">Product Category</label>
                            <input type="text" id="decon-product" value={b2cBrief.productCategory} onChange={e => setB2cBrief({...b2cBrief, productCategory: e.target.value})} className="w-full bg-slate-800 border border-slate-600 rounded-md p-2 text-sm" placeholder="e.g., luxury accessories" />
                        </div>
                    </div>
                )}

                {analysisType === 'competitiveDisplacement' && (
                     <div className="animate-fade-in space-y-4 p-4 border border-purple-500/50 rounded-lg bg-purple-900/10">
                        <div>
                           <label htmlFor="competitorUrl" className="block text-sm font-medium text-slate-300 mb-2">Competitor's Website URL</label>
                           <input type="url" id="competitorUrl" value={competitiveDisplacementBrief.contextualUrl} onChange={e => setCompetitiveDisplacementBrief({ contextualUrl: e.target.value })} className="w-full bg-slate-800 border border-slate-600 rounded-md p-2 text-sm" placeholder="https://competitor.com" required />
                           <p className="text-xs text-slate-400 mt-2">The AI will analyze this site to find weaknesses and create a displacement strategy.</p>
                        </div>
                    </div>
                )}

                {analysisType === 'salesCopilot' && (
                     <div className="animate-fade-in space-y-4 p-4 border border-red-500/50 rounded-lg bg-red-900/10">
                        <div>
                            <label htmlFor="salesContext" className="block text-sm font-medium text-slate-300 mb-2">Sales Context</label>
                            <textarea id="salesContext" rows={3} value={salesCopilotBrief.salesContext} onChange={e => setSalesCopilotBrief({...salesCopilotBrief, salesContext: e.target.value})} className="w-full bg-slate-800 border border-slate-600 rounded-md p-2 text-sm" placeholder="e.g., 'Selling a $5k/mo marketing retainer to a local gym owner. They seem interested but are hesitant about the price.'"></textarea>
                        </div>
                         <div>
                            <label htmlFor="prospectObjection" className="block text-sm font-medium text-slate-300 mb-2">Prospect's Objection</label>
                            <input type="text" id="prospectObjection" value={salesCopilotBrief.prospectObjection} onChange={e => setSalesCopilotBrief({...salesCopilotBrief, prospectObjection: e.target.value})} className="w-full bg-slate-800 border border-slate-600 rounded-md p-2 text-sm" placeholder="e.g., 'That sounds great, but it's a bit more than we were looking to spend right now.'" />
                        </div>
                    </div>
                )}

                {analysisType === 'starvingCrowd' && (
                    <div className="animate-fade-in space-y-4 p-4 border border-red-500/50 rounded-lg bg-red-900/10">
                        <div>
                            <label htmlFor="areaOfInterest" className="block text-sm font-medium text-slate-300 mb-2">Area of Interest</label>
                            <input type="text" id="areaOfInterest" value={starvingCrowdBrief.areaOfInterest} onChange={e => setStarvingCrowdBrief({...starvingCrowdBrief, areaOfInterest: e.target.value})} className="w-full bg-slate-800 border border-slate-600 rounded-md p-2 text-sm" placeholder="e.g., AI for small law firms, personalized supplements" />
                        </div>
                        <div>
                            <label htmlFor="targetDemographic" className="block text-sm font-medium text-slate-300 mb-2">Target Demographic (Optional)</label>
                            <input type="text" id="targetDemographic" value={starvingCrowdBrief.targetDemographic} onChange={e => setStarvingCrowdBrief({...starvingCrowdBrief, targetDemographic: e.target.value})} className="w-full bg-slate-800 border border-slate-600 rounded-md p-2 text-sm" placeholder="e.g., men over 40, new mothers" />
                        </div>
                        <div>
                            <label htmlFor="contextualUrl-starving" className="block text-sm font-medium text-slate-300 mb-2">Contextual URL (Optional)</label>
                            <input type="url" id="contextualUrl-starving" value={contextualUrl} onChange={e => setContextualUrl(e.target.value)} className="w-full bg-slate-800 border border-slate-600 rounded-md p-2 text-sm" placeholder="e.g., a relevant article, forum, or product" />
                        </div>
                    </div>
                )}

                {analysisType === 'aiVentureArchitect' && (
                    <div className="animate-fade-in space-y-4 p-4 border border-indigo-500/50 rounded-lg bg-indigo-900/10">
                        <div>
                           <label htmlFor="businessConcept" className="block text-sm font-medium text-slate-300 mb-2">High-Level Business Concept</label>
                           <textarea id="businessConcept" rows={3} value={aiVentureArchitectBrief.businessConcept} onChange={e => setAiVentureArchitectBrief({ businessConcept: e.target.value })} className="w-full bg-slate-800 border border-slate-600 rounded-md p-2 text-sm" placeholder="e.g., 'An AI-powered tool that inspects photos of a car and instantly generates a detailed vehicle history and valuation report.'"></textarea>
                        </div>
                    </div>
                )}

                {analysisType === 'dominanceBlueprint' && (
                    <div className="animate-fade-in space-y-4 p-4 border border-amber-500/50 rounded-lg bg-amber-900/10">
                        <div>
                           <label htmlFor="dominanceConcept" className="block text-sm font-medium text-slate-300 mb-2">Business Concept to Dominate</label>
                           <textarea id="dominanceConcept" rows={3} value={dominanceBlueprintBrief.businessConcept} onChange={e => setDominanceBlueprintBrief({...dominanceBlueprintBrief, businessConcept: e.target.value})} className="w-full bg-slate-800 border border-slate-600 rounded-md p-2 text-sm" placeholder="e.g., 'A phygital business using AI and human operators to provide on-demand, certified car inspections.'"></textarea>
                        </div>
                         <div>
                            <label htmlFor="dominanceCompetitor" className="block text-sm font-medium text-slate-300 mb-2">Primary Competitor URL (for SEO analysis)</label>
                            <input type="url" id="dominanceCompetitor" value={dominanceBlueprintBrief.competitorUrl} onChange={e => setDominanceBlueprintBrief({...dominanceBlueprintBrief, competitorUrl: e.target.value})} className="w-full bg-slate-800 border border-slate-600 rounded-md p-2 text-sm" placeholder="https://competitor.com" />
                        </div>
                    </div>
                )}

                {analysisType === 'b2bPlaybook' && (
                    <div className="animate-fade-in space-y-4 p-4 border border-teal-500/50 rounded-lg bg-teal-900/10">
                        <div className="flex rounded-md shadow-sm">
                           <button type="button" onClick={() => setPlaybookBrief(p => ({...p, playbookType: 'b2b'}))} className={`flex-1 py-2 px-4 text-sm font-medium rounded-l-md transition ${playbookBrief.playbookType === 'b2b' ? 'bg-teal-600 text-white z-10 ring-1 ring-teal-500' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>B2B Playbook</button>
                           <button type="button" onClick={() => setPlaybookBrief(p => ({...p, playbookType: 'b2c'}))} className={`flex-1 py-2 px-4 text-sm font-medium rounded-r-md transition ${playbookBrief.playbookType === 'b2c' ? 'bg-teal-600 text-white z-10 ring-1 ring-teal-500' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>B2C Playbook</button>
                        </div>
                        <div>
                           <label htmlFor="discoveryHypothesis" className="block text-sm font-medium text-slate-300 mb-2">Core Discovery Hypothesis</label>
                           <textarea id="discoveryHypothesis" rows={3} value={playbookBrief.discoveryHypothesis} onChange={e => setPlaybookBrief({...playbookBrief, discoveryHypothesis: e.target.value})} className="w-full bg-slate-800 border border-slate-600 rounded-md p-2 text-sm" placeholder="e.g., 'I believe that Series A funded CTOs are secretly terrified of their mounting technical debt, and would pay a premium for a confidential 'debt audit' service.'"></textarea>
                        </div>
                    </div>
                )}
                
                {analysisType === 'cashflowProtocol' && (
                    <div className="animate-fade-in space-y-4 p-4 border border-green-500/50 rounded-lg bg-green-900/10">
                        <div>
                           <label htmlFor="coreSkill" className="block text-sm font-medium text-slate-300 mb-2">Your Core Skill</label>
                           <input type="text" id="coreSkill" value={cashflowProtocolBrief.coreSkill} onChange={e => setCashflowProtocolBrief({ coreSkill: e.target.value })} className="w-full bg-slate-800 border border-slate-600 rounded-md p-2 text-sm" placeholder="e.g., 'Writing high-converting email copy', 'Building slick Webflow sites'" />
                        </div>
                    </div>
                )}

                {analysisType === 'alphaSignal' && (
                     <div className="animate-fade-in space-y-4 p-4 border border-red-500/50 rounded-lg bg-red-900/10">
                        <div>
                            <label htmlFor="revenueTarget" className="block text-sm font-medium text-slate-300 mb-2">Revenue Target</label>
                            <input type="text" id="revenueTarget" value={alphaSignalBrief.revenueTarget} onChange={e => setAlphaSignalBrief({...alphaSignalBrief, revenueTarget: e.target.value})} className="w-full bg-slate-800 border border-slate-600 rounded-md p-2 text-sm" placeholder="e.g., $100,000" />
                        </div>
                        <div>
                            <label htmlFor="timeframe" className="block text-sm font-medium text-slate-300 mb-2">Timeframe</label>
                            <input type="text" id="timeframe" value={alphaSignalBrief.timeframe} onChange={e => setAlphaSignalBrief({...alphaSignalBrief, timeframe: e.target.value})} className="w-full bg-slate-800 border border-slate-600 rounded-md p-2 text-sm" placeholder="e.g., 90 days" />
                        </div>
                         <div>
                            <label htmlFor="alpha-area" className="block text-sm font-medium text-slate-300 mb-2">Area of Interest / Core Skill</label>
                            <input type="text" id="alpha-area" value={alphaSignalBrief.areaOfInterest} onChange={e => setAlphaSignalBrief({...alphaSignalBrief, areaOfInterest: e.target.value})} className="w-full bg-slate-800 border border-slate-600 rounded-md p-2 text-sm" placeholder="e.g., 'B2B SaaS', 'Real Estate', 'Direct Response Marketing'" />
                        </div>
                    </div>
                )}
                
                {analysisType === 'loneWolf' && (
                    <div className="animate-fade-in p-4 border border-orange-500/50 rounded-lg bg-orange-900/10 text-center">
                        <p className="text-slate-300">The Lone Wolf protocol requires no initial input. The AI will generate high-leverage plays for a skilled solo operator based on current market conditions.</p>
                    </div>
                )}

                {analysisType === 'gatekeeperBypass' && (
                     <div className="animate-fade-in space-y-4 p-4 border border-sky-500/50 rounded-lg bg-sky-900/10">
                        <div>
                           <label htmlFor="opportunityDescription" className="block text-sm font-medium text-slate-300 mb-2">High-Level Opportunity Description</label>
                           <textarea id="opportunityDescription" rows={2} value={gatekeeperBypassBrief.opportunityDescription} onChange={e => setGatekeeperBypassBrief({ opportunityDescription: e.target.value })} className="w-full bg-slate-800 border border-slate-600 rounded-md p-2 text-sm" placeholder="e.g., 'Selling a 'done-for-you' AI-powered marketing service to solo consultants'"></textarea>
                        </div>
                    </div>
                )}
                
                {analysisType === 'videoStrategy' && (
                    <div className="animate-fade-in space-y-4 p-4 border border-purple-500/50 rounded-lg bg-purple-900/10">
                        <div>
                           <label htmlFor="serviceDescription" className="block text-sm font-medium text-slate-300 mb-2">Product or Service Description</label>
                           <textarea id="serviceDescription" rows={3} value={videoStrategyBrief.serviceDescription} onChange={e => setVideoStrategyBrief({ serviceDescription: e.target.value })} className="w-full bg-slate-800 border border-slate-600 rounded-md p-2 text-sm" placeholder="e.g., 'A subscription box for artisanal coffee sourced from sustainable farms.'"></textarea>
                        </div>
                    </div>
                )}

                {analysisType === 'imageFoundry' && (
                    <div className="animate-fade-in space-y-4 p-4 border border-indigo-500/50 rounded-lg bg-indigo-900/10">
                        <div>
                           <label htmlFor="imagePrompt" className="block text-sm font-medium text-slate-300 mb-2">Image Prompt</label>
                           <textarea id="imagePrompt" rows={3} value={imageFoundryBrief.prompt} onChange={e => setImageFoundryBrief({ prompt: e.target.value })} className="w-full bg-slate-800 border border-slate-600 rounded-md p-2 text-sm" placeholder="e.g., 'A photorealistic image of an astronaut playing guitar on Mars, cinematic lighting, 4k'"></textarea>
                        </div>
                    </div>
                )}
                
                {analysisType === 'aiVideoFoundry' && (
                     <div className="animate-fade-in space-y-4 p-4 border border-indigo-500/50 rounded-lg bg-indigo-900/10">
                        <div>
                           <label htmlFor="videoScript" className="block text-sm font-medium text-slate-300 mb-2">Video Script or Concept</label>
                           <textarea id="videoScript" rows={5} value={aiVideoFoundryBrief.script} onChange={e => setAIVideoFoundryBrief({ script: e.target.value })} className="w-full bg-slate-800 border border-slate-600 rounded-md p-2 text-sm" placeholder="Paste your video script here, or describe the concept in detail..."></textarea>
                        </div>
                    </div>
                )}
                
                {analysisType === 'realEstateAlpha' && (
                    <div className="animate-fade-in space-y-4 p-4 border border-amber-500/50 rounded-lg bg-amber-900/10">
                        <div>
                            <label htmlFor="realEstateNiche" className="block text-sm font-medium text-slate-300 mb-2">Real Estate Niche</label>
                            <select id="realEstateNiche" value={realEstateAlphaBrief.realEstateNiche} onChange={e => setRealEstateAlphaBrief({...realEstateAlphaBrief, realEstateNiche: e.target.value as any})} className="w-full bg-slate-800 border border-slate-600 rounded-md p-2 text-sm">
                                <option value="taxDeeds">Tax Deeds</option>
                                <option value="probate">Probate</option>
                                <option value="preForeclosure">Pre-Foreclosure</option>
                                <option value="postForeclosure">Post-Foreclosure</option>
                                <option value="commercialFlips">Commercial Flips</option>
                            </select>
                        </div>
                         <div>
                            <label htmlFor="realEstateData" className="block text-sm font-medium text-slate-300 mb-2">Upload Your Own Data (Optional .txt/.csv)</label>
                            <button type="button" onClick={() => realEstateFileInputRef.current?.click()} className="w-full text-sm bg-slate-800 border border-slate-600 rounded-md p-2 text-blue-400 hover:underline">
                                {realEstateAlphaBrief.uploadedData ? 'File Uploaded!' : 'Click to Upload List'}
                            </button>
                            <input type="file" ref={realEstateFileInputRef} onChange={handleRealEstateFileChange} className="hidden" accept=".txt,.csv" />
                        </div>
                    </div>
                )}

                {analysisType === 'chimericAgent' && (
                     <div className="animate-fade-in space-y-4 p-4 border border-fuchsia-500/50 rounded-lg bg-fuchsia-900/10">
                        <div>
                           <label htmlFor="subjectProfile" className="block text-sm font-medium text-slate-300 mb-2">Subject to Synthesize</label>
                           <input type="text" id="subjectProfile" value={chimericAgentBrief.subjectProfile} onChange={e => setChimericAgentBrief({ subjectProfile: e.target.value })} className="w-full bg-slate-800 border border-slate-600 rounded-md p-2 text-sm" placeholder="e.g., 'Elon Musk', 'Naval Ravikant'" />
                        </div>
                    </div>
                )}

                {analysisType === 'archimedesProtocol' && (
                     <div className="animate-fade-in p-4 border border-amber-500/50 rounded-lg bg-amber-900/10 text-center">
                        <p className="text-slate-300">The Archimedes Protocol requires no initial input. It generates a master gamelan for building an empire of leverage using AI.</p>
                    </div>
                )}
                
                {analysisType === 'sovereignEngine' && (
                    <div className="animate-fade-in space-y-4 p-4 border border-red-500/50 rounded-lg bg-red-900/10">
                        <div>
                           <label htmlFor="workflowDescription" className="block text-sm font-medium text-slate-300 mb-2">Workflow Description</label>
                           <textarea id="workflowDescription" rows={2} value={sovereignEngineBrief.workflowDescription} onChange={e => setSovereignEngineBrief({...sovereignEngineBrief, workflowDescription: e.target.value})} className="w-full bg-slate-800 border border-slate-600 rounded-md p-2 text-sm" placeholder="e.g., 'Take a topic, research it, write a blog post, then create 5 social media posts.'"></textarea>
                        </div>
                         <div>
                           <label htmlFor="initialInput" className="block text-sm font-medium text-slate-300 mb-2">Initial Input</label>
                           <input type="text" id="initialInput" value={sovereignEngineBrief.initialInput} onChange={e => setSovereignEngineBrief({...sovereignEngineBrief, initialInput: e.target.value})} className="w-full bg-slate-800 border border-slate-600 rounded-md p-2 text-sm" placeholder="e.g., 'The future of AI in marketing'" />
                        </div>
                    </div>
                )}

                <div className="pt-6 border-t border-slate-700 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <button type="submit" disabled={isLoading} className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-indigo-500 text-white font-bold py-3 px-8 rounded-lg hover:from-blue-700 hover:to-indigo-600 transition duration-200 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed">
                        {isLoading ? 'Generating...' : 'Generate Analysis'}
                    </button>
                     <div className="flex items-center space-x-2">
                        <label htmlFor="turbo-mode" className="text-sm text-slate-400">Turbo Mode:</label>
                        <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
                            <input type="checkbox" name="toggle" id="turbo-mode" checked={isTurboMode} onChange={() => setIsTurboMode(!isTurboMode)} className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer"/>
                            <label htmlFor="turbo-mode" className="toggle-label block overflow-hidden h-6 rounded-full bg-slate-700 cursor-pointer"></label>
                        </div>
                    </div>
                </div>

                {searchHistory.length > 0 && (
                    <div className="pt-4 border-t border-slate-800">
                        <h3 className="text-sm font-semibold text-slate-400 mb-2">Recent Analyses:</h3>
                        <div className="flex flex-wrap gap-2">
                            {searchHistory.map((brief, index) => (
                                <button key={index} type="button" onClick={() => populateFormFromBrief(brief)} className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1 rounded-full transition">
                                    {getBriefDescription(brief)}
                                </button>
                            ))}
                        </div>
                    </div>
                )}
            </form>
        </div>
    );
};

export default AudienceForm;