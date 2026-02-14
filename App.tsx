import React, { useState, useCallback, useEffect } from 'react';
import { 
  AnalysisResult, 
  DiscoveredAudience, 
  ScoredProspect, 
  MonetizationStrategy, 
  HighLeveragePlaybook, 
  StrategicBrief,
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
  SovereignAgent,
  SovereignTask,
  MarketMap,
  GatekeeperBypassReport,
  CashflowProtocolReport,
  RealEstateAlphaReport,
  ImageFoundryResult,
  SalesCopilotResponse,
  SovereignEngineReport,
  ArchimedesProtocolReport,
  FirstStrikeReport,
  AIVideoFoundryReport,
  EdgarAnomalyReport,
  Project,
  ProjectResults
} from './types';
import { 
  analyzeProspects, 
  discoverAudiences, 
  scoreProspects, 
  generateMonetizationStrategy, 
  generateHighLeveragePlaybook,
  findStarvingCrowdOpportunity,
  generateCompetitiveDisplacementBrief,
  generateAlphaAcquisitionPlaybook,
  validateProspects,
  generateVideoDemoStrategy,
  generateVideoWedgeStrategy,
  generateVeoVideo,
  getVeoOperationStatus,
  generateAIVentureBlueprint,
  generateAICode,
  deconstructB2CMarket,
  generateDominanceBlueprint,
  generatePhygitalDemoVideoStrategy,
  generateLandingPageBlueprint,
  generateLandingPageCode,
  generateAIVideoFoundryReport,
  generateAlphaSignalReport,
  generateChimericAgentReport,
  generateLoneWolfReport,
  generateSovereignAgents,
  generateMarketMap,
  generatePlaybookFromHypothesis,
  generateGatekeeperBypassReport,
  generateCashflowProtocolReport,
  generateRealEstateAlphaReport,
  generateImageFoundry,
  generateSalesCopilotResponse,
  generateSovereignEngineReport,
  generateArchimedesProtocolReport,
  generateFirstStrikeReport,
  generateVideoStrategyForBusinessConcept,
  scanEdgarAnomalies,
  InvalidApiKeyError
} from './services/geminiService';
import Header from './components/Header';
import AudienceForm from './components/AudienceForm';
import AudienceResults from './components/AudienceResults';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import VeoGenerator from './components/VeoGenerator';
import LandingPage from './components/LandingPage';
import AgentCommandCenter from './components/AgentCommandCenter';
import ProjectManager from './components/ProjectManager';

type AppView = 'strategy' | 'commandCenter';

const App: React.FC = () => {
  const [isAppEntered, setIsAppEntered] = useState<boolean>(false);
  const [currentView, setCurrentView] = useState<AppView>('strategy');
  const [analysisType, setAnalysisType] = useState<StrategicBrief['analysisType']>('starvingCrowd');
  const [lastBrief, setLastBrief] = useState<StrategicBrief | null>(null);
  const [searchHistory, setSearchHistory] = useState<StrategicBrief[]>([]);

  // Result States
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [discoveryResult, setDiscoveryResult] = useState<DiscoveredAudience[] | null>(null);
  const [b2cDiscoveryResult, setB2cDiscoveryResult] = useState<B2CDiscoveredAudience[] | null>(null);
  const [b2cDeconResult, setB2cDeconResult] = useState<B2CMarketDeconstruction | null>(null);
  const [opportunityBrief, setOpportunityBrief] = useState<OpportunityBrief | null>(null);
  const [competitiveDisplacementBrief, setCompetitiveDisplacementBrief] = useState<CompetitiveDisplacementBrief | null>(null);
  const [aiVentureBlueprint, setAiVentureBlueprint] = useState<AIVentureBlueprint | null>(null);
  const [dominanceBlueprint, setDominanceBlueprint] = useState<DominanceBlueprint | null>(null);
  const [alphaSignalReport, setAlphaSignalReport] = useState<AlphaSignalReport | null>(null);
  const [chimericAgentReport, setChimericAgentReport] = useState<ChimericAgentReport | null>(null);
  const [loneWolfReport, setLoneWolfReport] = useState<LoneWolfReport | null>(null);
  const [gatekeeperBypassReport, setGatekeeperBypassReport] = useState<GatekeeperBypassReport | null>(null);
  const [cashflowProtocolReport, setCashflowProtocolReport] = useState<CashflowProtocolReport | null>(null);
  const [realEstateAlphaReport, setRealEstateAlphaReport] = useState<RealEstateAlphaReport | null>(null);
  const [imageFoundryResult, setImageFoundryResult] = useState<ImageFoundryResult | null>(null);
  const [aiVideoFoundryReport, setAIVideoFoundryReport] = useState<AIVideoFoundryReport | null>(null);
  const [salesCopilotReport, setSalesCopilotReport] = useState<SalesCopilotResponse | null>(null);
  const [sovereignEngineReport, setSovereignEngineReport] = useState<SovereignEngineReport | null>(null);
  const [archimedesProtocolReport, setArchimedesProtocolReport] = useState<ArchimedesProtocolReport | null>(null);
  const [firstStrikeReport, setFirstStrikeReport] = useState<FirstStrikeReport | null>(null);
  const [edgarAnomalyReport, setEdgarAnomalyReport] = useState<EdgarAnomalyReport | null>(null);
  const [agentWorkforce, setAgentWorkforce] = useState<SovereignAgent[]>([]);
  const [marketMap, setMarketMap] = useState<MarketMap | null>(null);
  const [scoredProspectsResult, setScoredProspectsResult] = useState<ScoredProspect[] | null>(null);
  const [monetizationStrategy, setMonetizationStrategy] = useState<MonetizationStrategy | null>(null);
  const [playbook, setPlaybook] = useState<HighLeveragePlaybook | null>(null);
  const [alphaAcquisitionPlaybook, setAlphaAcquisitionPlaybook] = useState<AlphaAcquisitionPlaybook | null>(null);
  const [videoStrategy, setVideoStrategy] = useState<VideoStrategy | null>(null);
  const [businessVideoStrategy, setBusinessVideoStrategy] = useState<VideoStrategy | null>(null);
  const [phyGitalVideoStrategy, setPhyGitalVideoStrategy] = useState<PhyGitalVideoStrategy | null>(null);
  const [generatedCode, setGeneratedCode] = useState<AICode | null>(null);
  const [landingPageBlueprint, setLandingPageBlueprint] = useState<LandingPageBlueprint | null>(null);
  const [landingPageCode, setLandingPageCode] = useState<AICode | null>(null);
  
  const [veoOperation, setVeoOperation] = useState<any>(null);
  const [veoVideoUrl, setVeoVideoUrl] = useState<string | null>(null);
  const [isGeneratingVideo, setIsGeneratingVideo] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [activeAudienceForMonetization, setActiveAudienceForMonetization] = useState<DiscoveredAudience | B2CDiscoveredAudience | null>(null);
  
  const [savedProjects, setSavedProjects] = useState<Project[]>([]);
  const [projectManagerVisible, setProjectManagerVisible] = useState(false);

  useEffect(() => {
    try {
      const savedHistory = localStorage.getItem('searchHistory');
      if (savedHistory) setSearchHistory(JSON.parse(savedHistory));
      const savedWorkforce = localStorage.getItem('agentWorkforce');
      if (savedWorkforce) setAgentWorkforce(JSON.parse(savedWorkforce));
      const savedProjectsData = localStorage.getItem('savedProjects');
      if (savedProjectsData) setSavedProjects(JSON.parse(savedProjectsData));
    } catch (e) {
      console.error("Storage Recovery Error:", e);
    }
  }, []);

  const clearResults = (keepBrief = false) => {
    setAnalysisResult(null); setDiscoveryResult(null); setB2cDiscoveryResult(null);
    setB2cDeconResult(null); setOpportunityBrief(null); setCompetitiveDisplacementBrief(null);
    setAiVentureBlueprint(null); setDominanceBlueprint(null); setAlphaSignalReport(null);
    setChimericAgentReport(null); setLoneWolfReport(null); setGatekeeperBypassReport(null);
    setCashflowProtocolReport(null); setRealEstateAlphaReport(null); setImageFoundryResult(null);
    setSalesCopilotReport(null); setSovereignEngineReport(null); setArchimedesProtocolReport(null);
    setFirstStrikeReport(null); setEdgarAnomalyReport(null); setScoredProspectsResult(null);
    setMonetizationStrategy(null); setPlaybook(null); setAlphaAcquisitionPlaybook(null);
    setVideoStrategy(null); setBusinessVideoStrategy(null); setPhyGitalVideoStrategy(null);
    setGeneratedCode(null); setLandingPageBlueprint(null); setLandingPageCode(null);
    setMarketMap(null); setAIVideoFoundryReport(null);
    if (!keepBrief) setLastBrief(null);
  };

  const handleGenerate = useCallback(async (brief: StrategicBrief) => {
    setIsLoading(true);
    setError(null);
    // Don't wipe the screen yet - keep brief context
    setAnalysisType(brief.analysisType);
    setLastBrief(brief);

    try {
      console.log(`[App] Mission Dispatched: ${brief.analysisType}`);
      let result: any = null;
      
      switch (brief.analysisType) {
        case 'b2b':
          if (brief.goal === 'expand') {
              result = await analyzeProspects(brief);
              setAnalysisResult(result);
          } else {
              result = await discoverAudiences(brief);
              setDiscoveryResult(result);
          }
          break;
        case 'b2c':
          result = await discoverAudiences(brief);
          setB2cDiscoveryResult(result);
          break;
        case 'b2cDecon':
          result = await deconstructB2CMarket(brief);
          setB2cDeconResult(result);
          break;
        case 'starvingCrowd':
          result = await findStarvingCrowdOpportunity(brief);
          setOpportunityBrief(result);
          break;
        case 'competitiveDisplacement':
          result = await generateCompetitiveDisplacementBrief(brief);
          setCompetitiveDisplacementBrief(result);
          break;
        case 'videoStrategy':
           result = await generateVideoDemoStrategy(brief);
           setVideoStrategy(result);
           break;
        case 'aiVentureArchitect':
           result = await generateAIVentureBlueprint(brief);
           setAiVentureBlueprint(result);
           break;
        case 'dominanceBlueprint':
           result = await generateDominanceBlueprint(brief);
           setDominanceBlueprint(result);
           break;
        case 'alphaSignal':
            result = await generateAlphaSignalReport(brief);
            setAlphaSignalReport(result);
            break;
        case 'chimericAgent':
            result = await generateChimericAgentReport(brief);
            setChimericAgentReport(result);
            break;
        case 'loneWolf':
            result = await generateLoneWolfReport();
            setLoneWolfReport(result);
            break;
        case 'gatekeeperBypass':
            result = await generateGatekeeperBypassReport(brief);
            setGatekeeperBypassReport(result);
            break;
        case 'cashflowProtocol':
            result = await generateCashflowProtocolReport(brief);
            setCashflowProtocolReport(result);
            break;
        case 'realEstateAlpha':
            result = await generateRealEstateAlphaReport(brief);
            setRealEstateAlphaReport(result);
            break;
        case 'imageFoundry':
            result = await generateImageFoundry(brief);
            setImageFoundryResult(result);
            break;
        case 'salesCopilot':
            result = await generateSalesCopilotResponse(brief);
            setSalesCopilotReport(result);
            break;
        case 'sovereignEngine':
            result = await generateSovereignEngineReport(brief);
            setSovereignEngineReport(result);
            break;
        case 'archimedesProtocol':
            result = await generateArchimedesProtocolReport();
            setArchimedesProtocolReport(result);
            break;
        case 'b2bPlaybook':
            result = await generatePlaybookFromHypothesis(brief);
            setPlaybook(result);
            break;
        case 'aiVideoFoundry':
            if(brief.script) {
                result = await generateAIVideoFoundryReport(brief.script);
                setAIVideoFoundryReport(result);
            }
            break;
        case 'edgarAnomaly':
            result = await scanEdgarAnomalies(brief);
            setEdgarAnomalyReport(result);
            break;
      }
      
      if (!result) {
          throw new Error("The Strategic Engine completed without producing output. Please refine your input.");
      }
      
    } catch (err: any) {
      console.error("[Fatal Diagnostic Failure]", err);
      setError(err.message || "Engine failure detected. This usually happens when the input brief is too ambiguous for the required schema.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleGeneratePlaybook = useCallback(async () => {
    if (!monetizationStrategy || !activeAudienceForMonetization) return;
    setIsLoading(true); setError(null);
    try {
       const res = await generateHighLeveragePlaybook(monetizationStrategy, (activeAudienceForMonetization as any).quantitativeModel.decisionScoreFormula, analysisType as 'b2b' | 'b2c');
       setPlaybook(res);
    } catch(err: any) {
       setError(err.message || "High-level strategic synthesis failed.");
    } finally {
       setIsLoading(false);
    }
  }, [monetizationStrategy, activeAudienceForMonetization, analysisType]);

  const handleMonetize = useCallback(async (audience: DiscoveredAudience | B2CDiscoveredAudience) => {
    setIsLoading(true); setError(null);
    setActiveAudienceForMonetization(audience);
    try {
        setMonetizationStrategy(await generateMonetizationStrategy(audience));
    } catch(err: any) {
        setError(err.message || "Opportunity monetization modeling failed.");
    } finally {
        setIsLoading(false);
    }
  }, []);

  if (!isAppEntered) return <LandingPage onEnterApp={() => setIsAppEntered(true)} />;

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans">
      <Header currentView={currentView} onSetView={setCurrentView} onShowProjects={() => setProjectManagerVisible(true)} />
      <ProjectManager isVisible={projectManagerVisible} onClose={() => setProjectManagerVisible(false)} projects={savedProjects} onLoadProject={() => {}} onDeleteProject={() => {}} />
      <main className="container mx-auto px-4 py-8">
        {currentView === 'commandCenter' ? (
          <AgentCommandCenter workforce={agentWorkforce} onAssignTask={() => {}} onBuildToolFromAgent={() => {}} />
        ) : (
          <div className="max-w-3xl mx-auto">
            <AudienceForm 
              onGenerate={handleGenerate} 
              isLoading={isLoading} 
              searchHistory={searchHistory} 
              isTurboMode={false} 
              setIsTurboMode={() => {}} 
              analysisType={analysisType} 
              setAnalysisType={setAnalysisType} 
              briefToLoad={null} 
            />
            <div className="mt-12">
              {isLoading && <LoadingSpinner />}
              {error && <ErrorMessage message={error} />}
              {!isLoading && !error && (
                <AudienceResults
                  analysisType={analysisType as Exclude<StrategicBrief['analysisType'], 'veoVideo'>}
                  analysis={analysisResult} discovery={discoveryResult} b2cDiscovery={b2cDiscoveryResult}
                  b2cDeconResult={b2cDeconResult} opportunityBrief={opportunityBrief} competitiveDisplacementBrief={competitiveDisplacementBrief}
                  aiVentureBlueprint={aiVentureBlueprint} dominanceBlueprint={dominanceBlueprint} alphaSignalReport={alphaSignalReport}
                  chimericAgentReport={chimericAgentReport} loneWolfReport={loneWolfReport} gatekeeperBypassReport={gatekeeperBypassReport}
                  cashflowProtocolReport={cashflowProtocolReport} realEstateAlphaReport={realEstateAlphaReport} imageFoundryResult={imageFoundryResult}
                  salesCopilotReport={salesCopilotReport} sovereignEngineReport={sovereignEngineReport} archimedesProtocolReport={archimedesProtocolReport}
                  firstStrikeReport={firstStrikeReport} edgarAnomalyReport={edgarAnomalyReport} scoredProspects={scoredProspectsResult}
                  monetizationStrategy={monetizationStrategy} playbook={playbook} alphaAcquisitionPlaybook={alphaAcquisitionPlaybook}
                  onScore={(p) => analysisResult && scoreProspects(p, analysisResult).then(setScoredProspectsResult)}
                  onMonetize={handleMonetize} onGeneratePlaybook={handleGeneratePlaybook}
                  onGenerateAcquisitionPlaybook={() => playbook && generateAlphaAcquisitionPlaybook(playbook).then(setAlphaAcquisitionPlaybook)}
                  onRediscover={() => lastBrief && handleGenerate(lastBrief)}
                  onValidateLeads={() => {}} activeAudience={activeAudienceForMonetization} videoStrategy={videoStrategy}
                  businessVideoStrategy={businessVideoStrategy} phyGitalVideoStrategy={phyGitalVideoStrategy}
                  onGenerateVideoWedge={() => {}} onGenerateVideoForBusinessConcept={() => {}} onGeneratePhygitalDemoVideo={() => {}}
                  generatedCode={generatedCode} onGenerateCode={setGeneratedCode as any} onGenerateCodeFromOpportunity={() => {}}
                  landingPageBlueprint={landingPageBlueprint} landingPageCode={landingPageCode}
                  onGenerateLandingPageBlueprint={() => {}} onGenerateLandingPageCode={() => {}}
                  onDeployAgents={() => {}} marketMap={marketMap} onGenerateMarketMap={() => {}}
                  onSaveProject={() => {}} onGenerateFirstStrike={() => {}} onGenerateAIVideoFoundry={() => {}}
                  aiVideoFoundryReport={aiVideoFoundryReport}
                />
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
