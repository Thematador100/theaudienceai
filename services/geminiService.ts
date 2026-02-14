import { GoogleGenAI } from "@google/genai";
import { 
    AnalysisResult, 
    DiscoveredAudience, 
    MonetizationStrategy, 
    ScoredProspect, 
    HighLeveragePlaybook, 
    StrategicBrief,
    B2CDiscoveredAudience,
    OpportunityBrief,
    CompetitiveDisplacementBrief,
    AlphaAcquisitionPlaybook,
    VideoStrategy,
    LookalikeProspect,
    AIVentureBlueprint,
    AICode,
    B2CMarketDeconstruction,
    DominanceBlueprint,
    PhyGitalVideoStrategy,
    LandingPageBlueprint,
    AlphaSignalReport,
    ChimericAgentReport,
    LoneWolfReport,
    SovereignAgent,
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
    EdgarAnomalyReport
} from '../types';
import * as schemas from './geminiSchemas';

export class InvalidApiKeyError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'InvalidApiKeyError';
  }
}

function extractJson(text: string): string {
    const firstBrace = text.indexOf('{');
    const firstBracket = text.indexOf('[');
    let start = -1;
    let end = -1;

    if (firstBrace !== -1 && (firstBracket === -1 || firstBrace < firstBracket)) {
        start = firstBrace;
        end = text.lastIndexOf('}');
    } else if (firstBracket !== -1) {
        start = firstBracket;
        end = text.lastIndexOf(']');
    }

    if (start === -1 || end === -1 || end < start) {
        const cleaned = text.replace(/```json|```/g, '').trim();
        if (cleaned.startsWith('{') || cleaned.startsWith('[')) return cleaned;
        throw new Error("Could not find structured intelligence in AI response.");
    }

    return text.substring(start, end + 1);
}

const getModelName = (isComplex: boolean) => isComplex ? 'gemini-3-pro-preview' : 'gemini-3-flash-preview';

const methodologyPromptSnippet = `
**Analytical Frameworks Applied:**
- Jay Abraham's Strategy of Preeminence
- Engineering as Marketing (EaM)
- Bayesian Infiltration Modeling
`;

async function callGemini<T>(
    prompt: string, 
    schema: any, 
    isComplex: boolean = false, 
    useSearch: boolean = false
): Promise<T> {
  if (!process.env.API_KEY) {
    throw new InvalidApiKeyError("API Key missing.");
  }
  
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const modelName = getModelName(isComplex);
  
  console.log(`[GeminiService] Mission: ${modelName}`);

  try {
    const config: any = {
        responseMimeType: "application/json",
        responseSchema: schema,
    };

    if (isComplex && modelName.includes('pro')) {
        config.thinkingConfig = { thinkingBudget: 4000 };
    }

    if (useSearch) {
        config.tools = [{googleSearch: {}}];
        delete config.responseMimeType;
        delete config.responseSchema;
    }

    const response = await ai.models.generateContent({
      model: modelName,
      contents: prompt,
      config,
    });
    
    const rawText = response.text;
    if (!rawText) throw new Error('AI returned empty response.');

    try {
        const cleanedJson = extractJson(rawText);
        return JSON.parse(cleanedJson) as T;
    } catch (parseError: any) {
        console.error("[GeminiService] Raw Data:", rawText);
        throw new Error(`Data Mapping Error: ${parseError.message}`);
    }

  } catch (error: any) {
    if (error.message?.includes('API_KEY_INVALID') || error.message?.includes('401')) {
        throw new InvalidApiKeyError('Invalid API Key.');
    }
    throw error;
  }
}

// Actionable Export Functions
export const analyzeProspects = async (brief: StrategicBrief) => callGemini<AnalysisResult>(`Analyze B2B prospects: ${JSON.stringify(brief)}. ${methodologyPromptSnippet}`, schemas.b2bAnalysisSchema, true);
export const discoverAudiences = async (brief: StrategicBrief) => callGemini<any>(`Discover audiences for: ${JSON.stringify(brief)}.`, brief.analysisType === 'b2c' ? schemas.b2cDiscoverySchema : schemas.b2bDiscoverySchema, true);
export const generateHighLeveragePlaybook = async (strategy: MonetizationStrategy, hypothesis: string, type: 'b2b' | 'b2c') => callGemini<HighLeveragePlaybook>(`Generate playbook: ${JSON.stringify(strategy)}. Hypothesis: ${hypothesis}`, type === 'b2b' ? schemas.b2bPlaybookSchema : schemas.b2cPlaybookSchema, true);
export const findStarvingCrowdOpportunity = async (brief: StrategicBrief) => callGemini<OpportunityBrief>(`Find opportunity: ${JSON.stringify(brief)}`, schemas.opportunityBriefSchema, true);
export const scoreProspects = async (prospects: string, analysis: AnalysisResult) => callGemini<ScoredProspect[]>(`Score list: ${prospects} vs ICP: ${JSON.stringify(analysis.sharedProfile)}`, schemas.scoredProspectsSchema, false);
export const generateMonetizationStrategy = async (audience: any) => callGemini<MonetizationStrategy>(`Monetize segment: ${JSON.stringify(audience)}`, schemas.monetizationStrategySchema, true);
export const generateAIVentureBlueprint = async (brief: StrategicBrief) => callGemini<AIVentureBlueprint>(`Architect venture: ${brief.businessConcept}`, schemas.aiVentureBlueprintSchema, true);
export const generateDominanceBlueprint = async (brief: StrategicBrief) => callGemini<DominanceBlueprint>(`Dominance plan: ${brief.businessConcept}`, schemas.dominanceBlueprintSchema, true);
export const generateRealEstateAlphaReport = async (brief: StrategicBrief) => callGemini<RealEstateAlphaReport>(`Real Estate alpha: ${brief.realEstateNiche}`, schemas.realEstateAlphaReportSchema, true);
export const scanEdgarAnomalies = async (brief: StrategicBrief) => callGemini<EdgarAnomalyReport>(`Analyze EDGAR: ${brief.companyIdentifier}`, schemas.edgarAnomalyReportSchema, true, true);
export const generateCompetitiveDisplacementBrief = async (brief: StrategicBrief) => callGemini<CompetitiveDisplacementBrief>(`Displace: ${brief.contextualUrl}`, schemas.competitiveDisplacementSchema, true);
export const generateAlphaAcquisitionPlaybook = async (playbook: HighLeveragePlaybook) => callGemini<AlphaAcquisitionPlaybook>(`Acquire: ${playbook.positioningStatement}`, schemas.alphaAcquisitionSchema, true);
export const validateProspects = async (prospects: LookalikeProspect[]) => callGemini<any[]>(`Validate: ${JSON.stringify(prospects)}`, schemas.validatedProspectsSchema, true, true);
export const generateAICode = async (ultimatePrompt: string) => callGemini<AICode>(`Code tool: ${ultimatePrompt}`, schemas.aiCodeSchema, true);
export const deconstructB2CMarket = async (brief: StrategicBrief) => callGemini<B2CMarketDeconstruction>(`Deconstruct: ${brief.passionsAndHobbies}`, schemas.b2cDeconSchema, true);
export const generatePhygitalDemoVideoStrategy = async (dominance: DominanceBlueprint) => callGemini<PhyGitalVideoStrategy>(`Phygital script: ${dominance.executiveSummary}`, schemas.phyGitalVideoStrategySchema, true);
export const generateLandingPageBlueprint = async (prompt: string) => callGemini<LandingPageBlueprint>(`Blueprint for: ${prompt}`, schemas.landingPageBlueprintSchema, true);
export const generateLandingPageCode = async (blueprint: LandingPageBlueprint) => callGemini<AICode>(`Code page: ${JSON.stringify(blueprint)}`, schemas.aiCodeSchema, true);
export const generateAIVideoFoundryReport = async (script: string) => callGemini<AIVideoFoundryReport>(`Video SaaS brief: ${script}`, schemas.aiVideoFoundrySchema, true);
export const generateAlphaSignalReport = async (brief: StrategicBrief) => callGemini<AlphaSignalReport>(`Revenue signals: ${brief.revenueTarget}`, schemas.alphaSignalReportSchema, true);
export const generateChimericAgentReport = async (brief: StrategicBrief) => callGemini<ChimericAgentReport>(`Synthesize: ${brief.subjectProfile}`, schemas.chimericAgentReportSchema, true);
export const generateLoneWolfReport = async () => callGemini<LoneWolfReport>(`Lone Wolf protocol`, schemas.loneWolfReportSchema, true);
export const generateSovereignAgents = async (play: any, source: string) => callGemini<SovereignAgent[]>(`Deploy agents: ${JSON.stringify(play)}`, schemas.sovereignWorkforceSchema, true);
export const generateMarketMap = async (context: any, source: string) => callGemini<MarketMap>(`Market Map: ${JSON.stringify(context)}`, schemas.marketMapSchema, true);
export const generatePlaybookFromHypothesis = async (brief: StrategicBrief) => callGemini<HighLeveragePlaybook>(`Build playbook: ${brief.discoveryHypothesis}`, brief.playbookType === 'b2c' ? schemas.b2cPlaybookSchema : schemas.b2bPlaybookSchema, true);
export const generateGatekeeperBypassReport = async (brief: StrategicBrief) => callGemini<GatekeeperBypassReport>(`Bypass: ${brief.opportunityDescription}`, schemas.gatekeeperBypassReportSchema, true);
export const generateCashflowProtocolReport = async (brief: StrategicBrief) => callGemini<CashflowProtocolReport>(`Cashflow: ${brief.coreSkill}`, schemas.cashflowProtocolReportSchema, true);
export const generateImageFoundry = async (brief: StrategicBrief) => callGemini<ImageFoundryResult>(`Images: ${brief.prompt}`, schemas.imageFoundrySchema, true);
export const generateSalesCopilotResponse = async (brief: StrategicBrief) => callGemini<SalesCopilotResponse>(`Objection: ${brief.prospectObjection}`, schemas.salesCopilotSchema, true);
export const generateSovereignEngineReport = async (brief: StrategicBrief) => callGemini<SovereignEngineReport>(`Workflow: ${brief.workflowDescription}`, schemas.sovereignEngineReportSchema, true);
export const generateArchimedesProtocolReport = async () => callGemini<ArchimedesProtocolReport>(`Archimedes plan`, schemas.archimedesProtocolReportSchema, true);
export const generateFirstStrikeReport = async (context: any) => callGemini<FirstStrikeReport>(`First Strike: ${JSON.stringify(context)}`, schemas.firstStrikeReportSchema, true);
export const generateVideoStrategyForBusinessConcept = async (dominance: DominanceBlueprint) => callGemini<VideoStrategy>(`Video: ${dominance.executiveSummary}`, schemas.videoStrategySchema, true);
export const generateVideoDemoStrategy = async (brief: StrategicBrief) => callGemini<VideoStrategy>(`Demo: ${brief.serviceDescription}`, schemas.videoStrategySchema, true);
export const generateVideoWedgeStrategy = async (brief: CompetitiveDisplacementBrief) => callGemini<VideoStrategy>(`Wedge: ${JSON.stringify(brief)}`, schemas.videoStrategySchema, true);

export const generateVeoVideo = async ({ prompt, image, aspectRatio }: { prompt: string, image?: { imageBytes: string, mimeType: string }, aspectRatio: '16:9' | '9:16' }): Promise<any> => {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    return ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt,
        image: image ? { imageBytes: image.imageBytes, mimeType: image.mimeType } : undefined,
        config: { numberOfVideos: 1, resolution: '720p', aspectRatio }
    });
};

export const getVeoOperationStatus = async ({ operation }: { operation: any }): Promise<any> => {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    return ai.operations.getVideosOperation({ operation });
};
