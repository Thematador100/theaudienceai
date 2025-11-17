import React, { useState, useMemo } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { 
    AnalysisResult, 
    DiscoveredAudience, 
    ScoredProspect, 
    MonetizationStrategy, 
    HighLeveragePlaybook,
    B2CDiscoveredAudience,
    OpportunityBrief,
    CompetitiveDisplacementBrief,
    AlphaAcquisitionPlaybook,
    VideoStrategy,
    AIVentureBlueprint,
    AICode,
    LookalikeProspect,
    B2CMarketDeconstruction,
    DominanceBlueprint,
    PhyGitalVideoStrategy,
    LandingPageBlueprint,
    AlphaSignalReport,
    ChimericAgentReport,
    LoneWolfReport,
    GatekeeperBypassReport,
    CashflowProtocolReport,
    RealEstateAlphaReport,
    ImageFoundryResult,
    SalesCopilotResponse,
    SovereignEngineReport,
    ArchimedesProtocolReport,
    FirstStrikeReport,
    AIVideoFoundryReport,
    StrategicBrief,
    MarketMap,
    EdgarAnomalyReport
} from '../types';
import LeadCard from './LeadCard';
import DiscoveredAudienceCard from './DiscoveredAudienceCard';
import HowToFindLeadsGuide from './HowToFindLeadsGuide';
import ProspectScorer from './ProspectScorer';
import MonetizationStrategyReport from './MonetizationStrategyReport';
import HighLeveragePlaybookReport from './HighLeveragePlaybookReport';
import OpportunityBriefReport from './OpportunityBriefReport';
import CompetitiveDisplacementReport from './CompetitiveDisplacementReport';
import VideoWedgeStrategyReport from './VideoWedgeStrategyReport';
import AIVentureBlueprintReport from './AIVentureBlueprintReport';
import DominanceBlueprintReport from './DominanceBlueprintReport';
import AlphaSignalReportComponent from './AlphaSignalReport';
import ChimericAgentReportComponent from './ChimericAgentReport';
import LoneWolfReportComponent from './LoneWolfReport';
import GatekeeperBypassReportComponent from './GatekeeperBypassReportComponent';
import B2CDeconReport from './B2CDeconReport';
import MarketMapReport from './MarketMapReport';
import CashflowProtocolReportComponent from './CashflowProtocolReportComponent';
import RealEstateAlphaReportComponent from './RealEstateAlphaReportComponent';
import ImageFoundryReport from './ImageFoundryReport';
import SalesCopilotReportComponent from './SalesCopilotReportComponent';
import SovereignEngineReportComponent from './SovereignEngineReport';
import ArchimedesProtocolReportComponent from './ArchimedesProtocolReport';
import { FirstStrikeReportComponent } from './FirstStrikeReport';
import AIVideoFoundryReportComponent from './AIVideoFoundryReport';
import B2BAnalysisReport from './B2BAnalysisReport';

// FIX: Added a component to render the EdgarAnomalyReport
const EdgarAnomalyReportComponent: React.FC<{ report: EdgarAnomalyReport }> = ({ report }) => {
    return (
        <div className="max-w-4xl mx-auto bg-slate-800/70 rounded-xl border-2 border-red-500/50 shadow-2xl p-6 sm:p-8 animate-fade-in">
            <div className="text-center">
                <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-rose-400">
                    📉 EDGAR Anomaly Scanner Report
                </h2>
                <p className="text-slate-400 mt-2 mb-8">Forensic analysis of SEC filings for <span className="font-bold text-slate-200">{report.companyName}</span>.</p>
            </div>
            <div className="space-y-6">
                <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
                    <h3 className="font-bold text-slate-300">Executive Summary</h3>
                    <p className="text-sm text-slate-400 mt-1">{report.summary}</p>
                </div>

                <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
                    <h3 className="font-bold text-slate-300 mb-2">Key Findings</h3>
                    <div className="space-y-3">
                        {report.keyFindings.map((finding, i) => (
                            <div key={i} className="p-3 rounded bg-slate-950 border border-slate-800">
                                <div className="flex justify-between items-start">
                                    <h4 className="font-semibold text-rose-300">{finding.finding}</h4>
                                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${finding.severity === 'High' ? 'bg-red-900 text-red-300' : finding.severity === 'Medium' ? 'bg-yellow-900 text-yellow-300' : 'bg-green-900 text-green-300'}`}>{finding.severity}</span>
                                </div>
                                <p className="text-xs text-slate-400 mt-1">{finding.details}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-red-900/20 p-4 rounded-lg border border-red-500/50">
                    <h3 className="font-bold text-red-300 mb-2">Red Flags</h3>
                    <div className="space-y-3">
                        {report.redFlags.map((flag, i) => (
                            <div key={i} className="p-2 rounded bg-slate-950">
                                <h4 className="font-semibold text-slate-200 text-sm">🚩 {flag.flag}</h4>
                                <p className="text-xs text-slate-400 mt-1 pl-6">{flag.details}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
                    <h3 className="font-bold text-slate-300 mb-2">Source Filings</h3>
                     <ul className="list-disc list-inside text-sm text-slate-300 space-y-2">
                        {report.sourceFilings.map((filing, i) => (
                            <li key={i}>
                                <a href={filing.uri} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">
                                    {filing.title}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                {report.methodology && report.methodology.length > 0 && (
                     <div className="pt-4 border-t border-slate-700">
                        <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Methodology</h4>
                        <div className="flex flex-wrap gap-2">
                            {report.methodology.map(model => (
                                <span key={model} className="text-xs text-slate-400 bg-slate-950/50 border border-slate-700 rounded px-2 py-0.5">{model}</span>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};


interface AudienceResultsProps {
  analysisType: Exclude<StrategicBrief['analysisType'], 'veoVideo'>;
  analysis: AnalysisResult | null;
  discovery: DiscoveredAudience[] | null;
  b2cDiscovery: B2CDiscoveredAudience[] | null;
  b2cDeconResult: B2CMarketDeconstruction | null;
  opportunityBrief: OpportunityBrief | null;
  competitiveDisplacementBrief: CompetitiveDisplacementBrief | null;
  aiVentureBlueprint: AIVentureBlueprint | null;
  dominanceBlueprint: DominanceBlueprint | null;
  alphaSignalReport: AlphaSignalReport | null;
  chimericAgentReport: ChimericAgentReport | null;
  loneWolfReport: LoneWolfReport | null;
  gatekeeperBypassReport: GatekeeperBypassReport | null;
  cashflowProtocolReport: CashflowProtocolReport | null;
  realEstateAlphaReport: RealEstateAlphaReport | null;
  imageFoundryResult: ImageFoundryResult | null;
  salesCopilotReport: SalesCopilotResponse | null;
  sovereignEngineReport: SovereignEngineReport | null;
  archimedesProtocolReport: ArchimedesProtocolReport | null;
  firstStrikeReport: FirstStrikeReport | null;
  edgarAnomalyReport: EdgarAnomalyReport | null;
  scoredProspects: ScoredProspect[] | null;
  monetizationStrategy: MonetizationStrategy | null;
  playbook: HighLeveragePlaybook | null;
  alphaAcquisitionPlaybook: AlphaAcquisitionPlaybook | null;
  onScore: (prospectsToScore: string) => void;
  onMonetize: (audience: DiscoveredAudience | B2CDiscoveredAudience) => void;
  onGeneratePlaybook: () => void;
  onGenerateAcquisitionPlaybook: () => void;
  onRediscover: () => void;
  onValidateLeads: (prospects: LookalikeProspect[]) => void;
  activeAudience: DiscoveredAudience | B2CDiscoveredAudience | null;
  videoStrategy: VideoStrategy | null;
  businessVideoStrategy: VideoStrategy | null;
  phyGitalVideoStrategy: PhyGitalVideoStrategy | null;
  onGenerateVideoWedge: () => void;
  onGenerateVideoForBusinessConcept: () => void;
  onGeneratePhygitalDemoVideo: () => void;
  generatedCode: AICode | null;
  onGenerateCode: (ultimatePrompt: string) => void;
  onGenerateCodeFromOpportunity: (brief: OpportunityBrief) => void;
  landingPageBlueprint: LandingPageBlueprint | null;
  landingPageCode: AICode | null;
  onGenerateLandingPageBlueprint: (prompt: string) => void;
  onGenerateLandingPageCode: () => void;
  onDeployAgents: (play: any, sourceReportType: string) => void;
  marketMap: MarketMap | null;
  onGenerateMarketMap: (context: any, sourceReportType: string) => void;
  onSaveProject: (projectName: string) => void;
  onGenerateFirstStrike: (context: any) => void;
  onGenerateAIVideoFoundry: (script: string) => void;
  aiVideoFoundryReport: AIVideoFoundryReport | null;
}

const AudienceResults: React.FC<AudienceResultsProps> = ({
    analysisType,
    analysis,
    discovery,
    b2cDiscovery,
    b2cDeconResult,
    opportunityBrief,
    competitiveDisplacementBrief,
    aiVentureBlueprint,
    dominanceBlueprint,
    alphaSignalReport,
    chimericAgentReport,
    loneWolfReport,
    gatekeeperBypassReport,
    cashflowProtocolReport,
    realEstateAlphaReport,
    imageFoundryResult,
    salesCopilotReport,
    sovereignEngineReport,
    archimedesProtocolReport,
    firstStrikeReport,
    edgarAnomalyReport,
    scoredProspects,
    monetizationStrategy,
    playbook,
    alphaAcquisitionPlaybook,
    onScore,
    onMonetize,
    onGeneratePlaybook,
    onGenerateAcquisitionPlaybook,
    onRediscover,
    onValidateLeads,
    activeAudience,
    videoStrategy,
    businessVideoStrategy,
    phyGitalVideoStrategy,
    onGenerateVideoWedge,
    onGenerateVideoForBusinessConcept,
    onGeneratePhygitalDemoVideo,
    generatedCode,
    onGenerateCode,
    onGenerateCodeFromOpportunity,
    landingPageBlueprint,
    landingPageCode,
    onGenerateLandingPageBlueprint,
    onGenerateLandingPageCode,
    onDeployAgents,
    marketMap,
    onGenerateMarketMap,
    onSaveProject,
    onGenerateFirstStrike,
    onGenerateAIVideoFoundry,
    aiVideoFoundryReport
}) => {
    const [selectedLeads, setSelectedLeads] = useState<Set<string>>(new Set());
    const [filter, setFilter] = useState('');
    const [advancedFilter, setAdvancedFilter] = useState('');
    const [projectName, setProjectName] = useState('');
    const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);

    const handleToggleLead = (fullName: string) => {
        setSelectedLeads(prev => {
            const newSet = new Set(prev);
            if (newSet.has(fullName)) {
                newSet.delete(fullName);
            } else {
                newSet.add(fullName);
            }
            return newSet;
        });
    };

    const handleValidateSelectedLeads = () => {
        if (analysis?.lookalikeProspects && selectedLeads.size > 0) {
            const prospectsToValidate = analysis.lookalikeProspects.filter(p => selectedLeads.has(p.fullName));
            onValidateLeads(prospectsToValidate);
        }
    };

    const hasAnyResult = useMemo(() => [
        analysis, discovery, b2cDiscovery, b2cDeconResult, opportunityBrief, competitiveDisplacementBrief,
        aiVentureBlueprint, dominanceBlueprint, alphaSignalReport, chimericAgentReport, loneWolfReport,
        gatekeeperBypassReport, cashflowProtocolReport, realEstateAlphaReport, imageFoundryResult,
        salesCopilotReport, sovereignEngineReport, archimedesProtocolReport, marketMap, firstStrikeReport,
        aiVideoFoundryReport, edgarAnomalyReport
    ].some(res => res !== null), [
        analysis, discovery, b2cDiscovery, b2cDeconResult, opportunityBrief, competitiveDisplacementBrief,
        aiVentureBlueprint, dominanceBlueprint, alphaSignalReport, chimericAgentReport, loneWolfReport,
        gatekeeperBypassReport, cashflowProtocolReport, realEstateAlphaReport, imageFoundryResult,
        salesCopilotReport, sovereignEngineReport, archimedesProtocolReport, marketMap, firstStrikeReport,
        aiVideoFoundryReport, edgarAnomalyReport
    ]);

    const filteredLeads = useMemo(() => {
        if (!analysis?.lookalikeProspects) return [];
        const lowerFilter = filter.toLowerCase();
        
        const advancedTerms = (advancedFilter.toLowerCase().match(/"[^"]+"|[\w']+/g) || []).filter(term => term);
        
        return analysis.lookalikeProspects.filter(prospect => {
            const prospectText = `${prospect.fullName} ${prospect.jobTitle} ${prospect.companyName}`.toLowerCase();
            
            if (lowerFilter && !prospectText.includes(lowerFilter)) {
                return false;
            }
            
            if (advancedTerms.length > 0) {
                return advancedTerms.every(term => {
                    const cleanTerm = term.replace(/"/g, '');
                    return prospectText.includes(cleanTerm);
                });
            }
            
            return true;
        });
    }, [analysis, filter, advancedFilter]);
    
    const handleDownloadPdf = async () => {
        const reportElement = document.getElementById('report-content');
        if (reportElement) {
            setIsDownloadingPdf(true);
            try {
                const noPrintElements = reportElement.querySelectorAll('.no-print');
                noPrintElements.forEach(el => el.classList.add('hidden'));

                const canvas = await html2canvas(reportElement, {
                    scale: 2,
                    backgroundColor: '#ffffff', // Use white background for PDF
                    useCORS: true,
                });

                noPrintElements.forEach(el => el.classList.remove('hidden'));
                
                const imgData = canvas.toDataURL('image/png');
                const pdf = new jsPDF({
                    orientation: 'p',
                    unit: 'px',
                    format: [canvas.width, canvas.height]
                });
                pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
                pdf.save(`AudienceAI_Report_${new Date().toISOString().split('T')[0]}.pdf`);

            } catch (error) {
                console.error("Error generating PDF:", error);
            } finally {
                 setIsDownloadingPdf(false);
            }
        }
    };
    
    if (!hasAnyResult) {
        return null;
    }
    
    return (
        <div id="report-content">
            {isDownloadingPdf && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center no-print">
                    <div className="text-white text-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-white mx-auto mb-4"></div>
                        <p>Generating PDF, please wait...</p>
                    </div>
                </div>
            )}
            
            <div className="max-w-4xl mx-auto mb-8 text-center no-print">
                 <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700 inline-block">
                    <input
                        type="text"
                        value={projectName}
                        onChange={(e) => setProjectName(e.target.value)}
                        placeholder="Enter project name to save"
                        className="bg-slate-700 text-white rounded-l-md px-3 py-2 text-sm"
                    />
                    <button
                        onClick={() => onSaveProject(projectName)}
                        disabled={!projectName}
                        className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-3 rounded-r-md transition text-sm disabled:bg-slate-600"
                    >
                        Save Project
                    </button>
                     <button onClick={handleDownloadPdf} className="ml-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-3 rounded-md transition text-sm">
                        Download as PDF
                    </button>
                </div>
            </div>

            {analysisType === 'b2b' && analysis && (
                 <>
                    <B2BAnalysisReport analysis={analysis} />
                    <div className="max-w-6xl mx-auto mt-12">
                         <h2 className="text-3xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                             Lookalike Prospects
                         </h2>
                         <HowToFindLeadsGuide />

                         <div className="my-8 sticky top-24 z-20 bg-slate-900/80 backdrop-blur-sm p-4 rounded-lg border border-slate-700 no-print">
                            {/* Filtering UI would go here */}
                         </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredLeads.map(prospect => (
                                <LeadCard key={prospect.fullName} prospect={prospect} isSelected={selectedLeads.has(prospect.fullName)} onToggleSelect={handleToggleLead} filter={filter} advancedFilter={advancedFilter} />
                            ))}
                        </div>
                        {selectedLeads.size > 0 && (
                            <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-30 no-print">
                                <button onClick={handleValidateSelectedLeads} className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg shadow-lg">
                                    Validate {selectedLeads.size} Selected Lead{selectedLeads.size > 1 ? 's' : ''}
                                </button>
                            </div>
                        )}
                        <ProspectScorer onScore={onScore} scoredProspects={scoredProspects} />
                    </div>
                </>
            )}

            {analysisType === 'b2b' && discovery && (
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-3xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 mb-8">
                        Discovered B2B Audience Segments
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {discovery.map((audience, index) => (
                            <DiscoveredAudienceCard key={index} audience={audience} index={index} analysisType="b2b" onMonetize={onMonetize} activeAudienceName={activeAudience?.audienceName} />
                        ))}
                    </div>
                </div>
            )}
            
            {analysisType === 'b2c' && b2cDiscovery && (
                 <div className="max-w-6xl mx-auto">
                    <h2 className="text-3xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-rose-400 mb-4">
                        Discovered Consumer Tribes
                    </h2>
                     <div className="text-center mb-8 no-print">
                        <button onClick={onRediscover} className="text-sm text-blue-400 hover:underline">
                            Didn't find what you were looking for? Try re-running discovery.
                        </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {b2cDiscovery.map((audience, index) => (
                            <DiscoveredAudienceCard key={index} audience={audience} index={index} analysisType="b2c" onMonetize={onMonetize} activeAudienceName={activeAudience?.audienceName} />
                        ))}
                    </div>
                </div>
            )}
            
            {analysisType === 'b2cDecon' && b2cDeconResult && (
                <B2CDeconReport brief={b2cDeconResult} onGenerateMarketMap={() => onGenerateMarketMap(b2cDeconResult, 'B2C Deconstruction')} />
            )}

            {analysisType === 'starvingCrowd' && opportunityBrief && (
                <OpportunityBriefReport brief={opportunityBrief} generatedCode={generatedCode} onGenerateCodeFromOpportunity={onGenerateCodeFromOpportunity} landingPageBlueprint={landingPageBlueprint} landingPageCode={landingPageCode} onGenerateLandingPageBlueprint={onGenerateLandingPageBlueprint} onGenerateLandingPageCode={onGenerateLandingPageCode} onGenerateAIVideoFoundry={onGenerateAIVideoFoundry} />
            )}
            
            {analysisType === 'competitiveDisplacement' && competitiveDisplacementBrief && (
                <CompetitiveDisplacementReport brief={competitiveDisplacementBrief} onGenerateVideoWedge={onGenerateVideoWedge} videoStrategy={videoStrategy} onGenerateMarketMap={() => onGenerateMarketMap(competitiveDisplacementBrief, 'Competitive Displacement')} />
            )}

            {analysisType === 'aiVentureArchitect' && aiVentureBlueprint && (
                <AIVentureBlueprintReport blueprint={aiVentureBlueprint} onGenerateCode={onGenerateCode} generatedCode={generatedCode}/>
            )}
            
            {analysisType === 'dominanceBlueprint' && dominanceBlueprint && (
                <DominanceBlueprintReport 
                    blueprint={dominanceBlueprint} 
                    onGenerateMarketMap={() => onGenerateMarketMap(dominanceBlueprint, 'Dominance Blueprint')} 
                    phyGitalVideoStrategy={phyGitalVideoStrategy} 
                    businessVideoStrategy={businessVideoStrategy}
                    onGeneratePhygitalDemoVideo={onGeneratePhygitalDemoVideo}
                    onGenerateVideoForBusinessConcept={onGenerateVideoForBusinessConcept}
                    onDeployAgents={onDeployAgents} 
                    onGenerateFirstStrike={() => onGenerateFirstStrike(dominanceBlueprint)} 
                />
            )}
            
            {analysisType === 'alphaSignal' && alphaSignalReport && (
                <AlphaSignalReportComponent report={alphaSignalReport} onDeployAgents={onDeployAgents} />
            )}

            {analysisType === 'chimericAgent' && chimericAgentReport && (
                <ChimericAgentReportComponent report={chimericAgentReport} onDeployAgents={onDeployAgents} />
            )}

            {analysisType === 'loneWolf' && loneWolfReport && (
                <LoneWolfReportComponent report={loneWolfReport} onDeployAgents={onDeployAgents} />
            )}
            
            {analysisType === 'gatekeeperBypass' && gatekeeperBypassReport && (
                <GatekeeperBypassReportComponent report={gatekeeperBypassReport} />
            )}
            
            {analysisType === 'cashflowProtocol' && cashflowProtocolReport && (
                <CashflowProtocolReportComponent report={cashflowProtocolReport} onDeployAgents={onDeployAgents} />
            )}
            
            {analysisType === 'realEstateAlpha' && realEstateAlphaReport && (
                <RealEstateAlphaReportComponent report={realEstateAlphaReport} onDeployAgents={onDeployAgents} onGenerateFirstStrike={() => onGenerateFirstStrike(realEstateAlphaReport)} />
            )}

            {analysisType === 'imageFoundry' && imageFoundryResult && (
                <ImageFoundryReport result={imageFoundryResult} />
            )}
            
            {analysisType === 'salesCopilot' && salesCopilotReport && (
                <SalesCopilotReportComponent report={salesCopilotReport} />
            )}

            {analysisType === 'sovereignEngine' && sovereignEngineReport && (
                <SovereignEngineReportComponent report={sovereignEngineReport} />
            )}

            {analysisType === 'archimedesProtocol' && archimedesProtocolReport && (
                <ArchimedesProtocolReportComponent report={archimedesProtocolReport} onDeployAgents={onDeployAgents} />
            )}

            {analysisType === 'edgarAnomaly' && edgarAnomalyReport && (
                <EdgarAnomalyReportComponent report={edgarAnomalyReport} />
            )}
            
            {analysisType === 'aiVideoFoundry' && aiVideoFoundryReport && (
                <AIVideoFoundryReportComponent report={aiVideoFoundryReport} />
            )}
            
            {firstStrikeReport && (
                <FirstStrikeReportComponent report={firstStrikeReport} />
            )}

            {analysisType === 'videoStrategy' && videoStrategy && (
                <div className="max-w-4xl mx-auto"><VideoWedgeStrategyReport strategy={videoStrategy} /></div>
            )}
            
            {monetizationStrategy && (
                <MonetizationStrategyReport strategy={monetizationStrategy} onGeneratePlaybook={onGeneratePlaybook} analysisType={analysisType === 'b2c' ? 'b2c' : 'b2b'}/>
            )}
            
            {playbook && (
                <HighLeveragePlaybookReport playbook={playbook} analysisType={analysisType === 'b2c' ? 'b2c' : 'b2b'} onGenerateAcquisitionPlaybook={onGenerateAcquisitionPlaybook} alphaAcquisitionPlaybook={alphaAcquisitionPlaybook} onDeployAgents={onDeployAgents} onGenerateAIVideoFoundry={onGenerateAIVideoFoundry} />
            )}
            
            {marketMap && (
                <MarketMapReport report={marketMap} />
            )}
        </div>
    );
};

export default AudienceResults;
