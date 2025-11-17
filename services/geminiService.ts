
import { GoogleGenAI, Modality } from "@google/genai";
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

// --- Custom Error for Invalid API Keys ---
export class InvalidApiKeyError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'InvalidApiKeyError';
  }
}

const getModel = (isTurbo: boolean) => (isTurbo ? 'gemini-2.5-flash' : 'gemini-2.5-pro');

const methodologyPromptSnippet = `
**CRITICAL: Advanced Hedge Fund Methodology**
In the 'methodology' section of your output, you MUST list the specific, advanced analytical models and frameworks you synthesized to arrive at your conclusions. Do not use generic terms. Instead, reference sophisticated quantitative and strategic models analogous to those used by top-tier hedge funds. Your selection must be relevant to the analysis performed.

**Example Models (select and adapt from this list or similar concepts):**
- **Quantitative & ML:**
    - 'Bayesian Inference for Prospect Scoring': To update the probability of a prospect being a good fit as new data emerges.
    - 'Gradient-Boosted Decision Trees (XGBoost simulation)': For modeling complex, non-linear relationships between data signals and purchasing intent.
    - 'Natural Language Processing (NLP) with Transformer models (BERT-analogue)': For deep sentiment and psycholinguistic analysis of market conversations.
    - 'Factor-Based Modeling': To identify and weight the key attributes (factors) driving audience behavior.
    - 'Monte Carlo Simulation': To forecast potential market size and revenue outcomes under uncertainty.
- **Strategic & Game Theory:**
    - 'Reflexivity Theory (Soros-inspired)': To model the feedback loops between market perceptions and underlying fundamentals.
    - 'Game Theory - Asymmetric Information Analysis': To identify opportunities where the user has an information advantage.
    - 'Second-Order Thinking': To anticipate the cascading effects of a strategic move.
    - 'Network Analysis (Graph Theory)': To map influence and information flow within a market or company.
- **Alternative Data:**
    - 'Digital Exhaust Analysis': To find predictive signals in publicly available, but often ignored, data trails.

Your chosen methodologies must reflect the depth and rigor of a world-class quantitative analyst.
`;


async function callGemini<T>(prompt: string, schema: any, isTurboMode: boolean, useSearch: boolean = false): Promise<any> {
  if (!process.env.API_KEY) {
    throw new InvalidApiKeyError("API key is not configured. Please set it up in your environment variables.");
  }
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const model = getModel(isTurboMode);
  
  try {
    const config: any = {
        responseMimeType: "application/json",
        responseSchema: schema,
    };

    if (useSearch) {
        config.tools = [{googleSearch: {}}];
    }

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: config,
    });
    
    // For search-grounded calls, we need the full response object
    if (useSearch) {
        const jsonString = response.text;
        if (!jsonString) throw new Error('API returned an empty response.');
        const cleanedJsonString = jsonString.replace(/^```json\s*|```\s*$/g, '').trim();
        const parsedResult = JSON.parse(cleanedJsonString) as T;
        return { ...response, parsedResult };
    }
    
    // For regular JSON calls
    const jsonString = response.text;
    if (!jsonString) {
        throw new Error('API returned an empty response.');
    }
    
    const cleanedJsonString = jsonString.replace(/^```json\s*|```\s*$/g, '').trim();
    return JSON.parse(cleanedJsonString) as T;

  } catch (error) {
    if (error instanceof Error) {
        if (error.message.includes('API_KEY_INVALID') || error.message.includes('API key not valid')) {
            throw new InvalidApiKeyError('The provided API key is invalid or was rejected by Google.');
        }
        console.error("Gemini API Error:", error);
        throw new Error(`Gemini API call failed: ${error.message}`);
    }
    throw new Error('An unknown error occurred while calling the Gemini API.');
  }
}

export const analyzeProspects = async (brief: StrategicBrief, isTurboMode: boolean): Promise<AnalysisResult> => {
    const prompt = `
        Act as a Quantitative Analyst and a master of psychographics. Your task is to perform a deep analysis of the provided context to create a hedge-fund-grade Ideal Customer Profile.
        **Context:**
        - Industry: ${brief.industry || 'Not provided'}
        - Company Website: ${brief.contextualUrl || 'Not provided'}
        - Competitor Website: ${brief.competitorUrl || 'Not provided'}
        - Golden Customer List:\n${brief.prospectList}
        **Your Mandate:**
        1.  **Infer Demographics:** Use data synthesis to infer the likely age range, income level, and common geographic locations for these professionals.
        2.  **Deep Psychographics:** For 'motivations', go beyond surface-level desires. Provide a deep analysis of the underlying psychological drivers (e.g., Fear of Obsolescence, Aspiration for Status) and their direct purchasing implications.
        3.  **CRITICAL: Quantitative Modeling:** Replace any vague hypothesis with a rigorous, causal Quantitative Model.
            -   **Decision Score Formula:** You MUST provide a dimensionless decision score formula: \`Adoption Probability p = σ(β₀ + β·S)\`, where S is a composite score. Define S as: \`S = C · PV · Σᵢ (Wᵢ · Eᵢ · Rᵢ) − Cost\`.
            -   **Variable Definitions:** Provide "snap-in" definitions for every variable: Eᵢ (effect size), Rᵢ (reliability), Wᵢ (importance), PV (Proof Velocity), C (Credibility), and Cost.
            -   **Property Tests:** Define physics-style property tests for model integrity (Monotonicity, Bounds, Sanity, OOD).
            -   **Experiment Plan:** Outline a testable experiment (H1, Test, Metric, Success) to validate the model.
            -   **JSON Output:** Provide a sample JSON object for a lead based on this model, ready for a CRM.
        4.  **CRITICAL: Psycholinguistic Routing:** Convert the audience's emotional mix into an operational marketing system.
            -   **Routing Logic:** Explain the logic for mapping emotional drivers (Frustration, Anxiety, etc.) to marketing angles (Speed/Relief, Assurance/Safety, etc.).
            -   **Hero Variants:** You MUST provide four verbatim, drop-in hero variants. Each must include a compelling **headline** and a matching **ad hook**.
        5.  **CRITICAL: Data for Visualizations:** Generate structured data for the charts.
            -   For 'decisionDecomposition', provide an array of {label, value} objects.
            -   For 'angleUplift', provide an array of {segment, angle, uplift} objects.
        6.  **Generate Lookalikes:** Generate a list of 8-12 plausible lookalike prospects with rationales and search queries.
        ${methodologyPromptSnippet}`;
    return callGemini<AnalysisResult>(prompt, schemas.b2bAnalysisSchema, isTurboMode);
};

export const discoverAudiences = async (brief: StrategicBrief, isTurboMode: boolean): Promise<DiscoveredAudience[] | B2CDiscoveredAudience[]> => {
    const quantitativePrompt = `
        CRITICAL: Instead of a simple discovery hypothesis and correlational formula, you MUST generate a full, hedge-fund-grade Quantitative Model. This includes:
        1.  A causal 'DecisionScore' formula: p = σ(β₀ + β·S), where S = C·PV·Σ(W·E·R)−Cost.
        2.  "Snap-in" definitions for all variables (E, R, W, PV, C, Cost).
        3.  Physics-style property tests for model integrity.
        4.  A testable experiment plan.
        5.  A sample JSON object for a lead.
        CRITICAL: You must also generate structured data for the DataVisualizationSuite charts (decisionDecomposition and angleUplift).
        ${methodologyPromptSnippet}`;

    if (brief.analysisType === 'b2c') {
        const prompt = `
        Discover up to 5 distinct, high-potential B2C audience segments (consumer tribes) based on the following information.
        - Passions/Hobbies: ${brief.passionsAndHobbies}
        - Product Category: ${brief.productCategory || 'Not provided'}
        - Competitor Brands: ${brief.competitorBrands || 'Not provided'}
        For each discovered tribe, provide a detailed profile including demographics, psychographics, and buying triggers.
        ${quantitativePrompt}`;
        return callGemini<B2CDiscoveredAudience[]>(prompt, schemas.b2cDiscoverySchema, isTurboMode);
    }
    
    const prompt = `
    Discover up to 5 distinct, high-potential B2B audience segments based on the following information.
    - Target Industry: ${brief.industry || 'Not provided'}
    - User's Company Website (for context): ${brief.contextualUrl || 'Not provided'}
    - Competitor's Website: ${brief.competitorUrl || 'Not provided'}
    For each discovered audience, provide a detailed profile including demographics and psychographics.
    For 'motivations', provide a deep analysis detailing the core psychological driver and its purchasing implication.
    ${quantitativePrompt}`;
    return callGemini<DiscoveredAudience[]>(prompt, schemas.b2bDiscoverySchema, isTurboMode);
};

export const scoreProspects = async (prospectsToScore: string, analysisResult: AnalysisResult): Promise<ScoredProspect[]> => {
    const prompt = `
        Act as a Quantitative Analyst. You are given an Ideal Customer Profile (ICP) and a raw list of prospects. Your task is to score each prospect against the ICP on a scale of 0-100 and provide a rationale.
        **Ideal Customer Profile (ICP):**\n${JSON.stringify(analysisResult.sharedProfile, null, 2)}
        **Raw Prospect List:**\n${prospectsToScore}`;
    return callGemini<ScoredProspect[]>(prompt, schemas.scoredProspectsSchema, true);
};

export const generateMonetizationStrategy = async (audience: DiscoveredAudience | B2CDiscoveredAudience, isTurboMode: boolean): Promise<MonetizationStrategy> => {
     const prompt = `
        Act as a top-tier Venture Capitalist and Product Strategist. Analyze the provided Audience Profile and generate a complete Monetization Strategy.
        **Audience Profile:**\n${JSON.stringify(audience, null, 2)}
        **Your Mandate:**
        1.  **Core Opportunity:** Summarize the core, non-obvious opportunity.
        2.  **Product Ideas (2-3):** Generate distinct, high-potential product/service ideas. For EACH idea:
            -   **Financial Narrative:** Provide a specific, quantified financial projection (e.g., '$250k ARR in 18 months') and a compelling narrative justifying the numbers (pricing, market assumptions, etc.).
            -   **AI Leverage:** Detail a concrete 10x advantage provided by AI in the product.
            -   **Pricing Model:** Create a plausible multi-tiered pricing model.
        3.  **Lead Source Protocol:** Provide a concrete, actionable plan for finding the first customers using specific platforms and filtering criteria.`;
    return callGemini<MonetizationStrategy>(prompt, schemas.monetizationStrategySchema, isTurboMode);
};

export const generateHighLeveragePlaybook = async (strategy: MonetizationStrategy, hypothesis: string, type: 'b2b' | 'b2c', isTurboMode: boolean): Promise<HighLeveragePlaybook> => {
    const schema = type === 'b2b' ? schemas.b2bPlaybookSchema : schemas.b2cPlaybookSchema;
    const prompt = `
        Act as a "Billionaire Playbook" strategist, synthesizing the works of Alex Hormozi, Dan Kennedy, and other masters.
        Analyze the provided Monetization Strategy and generate the ultimate high-leverage playbook for a ${type.toUpperCase()} business.
        **Monetization Strategy:**\n${JSON.stringify(strategy, null, 2)}
        **Core Hypothesis / Insight:** "${hypothesis}"
        **Your Mandate:** Generate a complete playbook including positioning, persona, irresistible offer (with sales pitch asset), marketing funnel, and a final piece of wisdom.
        For B2B, include a Search & Acquisition Protocol and Client Acquisition Engine.
        For B2C, include an Asymmetric Wedge Strategy.`;
    return callGemini<HighLeveragePlaybook>(prompt, schema, isTurboMode);
};

export const findStarvingCrowdOpportunity = async (brief: StrategicBrief, isTurboMode: boolean): Promise<OpportunityBrief> => {
    // FIX: Moved quantitativePrompt declaration before its usage in the main prompt.
    const quantitativePrompt = `
        CRITICAL: You MUST generate a full, hedge-fund-grade Quantitative Model, DataVisualizationSuite, and MarketMindAnalysis as part of the brief.
        ${methodologyPromptSnippet}`;
    const prompt = `
        Act as a master direct-response marketer in the vein of Gary Halbert. Your sole mission is to find a "Starving Crowd" with a "hair on fire" problem and build a complete business model to solve it.
        **Area of Interest:** ${brief.areaOfInterest || 'Any'}
        **Target Demographic:** ${brief.targetDemographic || 'Any'}
        **Contextual URL (if provided):** ${brief.contextualUrl || 'None'}
        **Your Mandate:**
        1.  **Run The Gauntlet:** Ruthlessly evaluate the opportunity against Halbert's criteria.
        2.  **Identify Starving Crowd & Aspirin Problem:** Define them with precision.
        3.  **Architect an AI-Powered Solution:** This MUST include a "Results-in-Advance" mechanism, an "Irresistible Offer," an AI Automation Protocol for delivery, and a complete Sales Pitch Asset (persona, script, video prompt).
        4.  **Define Fastest Path to Cash & Asymmetric JV:** Find the quickest traction channel and a non-obvious partner strategy.
        5.  **Develop Meta-Monetization:** Create a "Business-in-a-Box" angle to sell the opportunity itself.
        ${quantitativePrompt}
        - Generate a complete Psycholinguistic analysis via the MarketMindAnalysis schema.
        - Your entire output MUST conform to the OpportunityBrief schema.`;
    return callGemini<OpportunityBrief>(prompt, schemas.opportunityBriefSchema, isTurboMode);
};

export const generateCompetitiveDisplacementBrief = async (brief: StrategicBrief, isTurboMode: boolean): Promise<CompetitiveDisplacementBrief> => {
    const prompt = `
        Act as a corporate espionage and counter-intelligence expert. Analyze the competitor at ${brief.contextualUrl} to create a Competitive Displacement Brief.
        **Your Mandate:**
        1.  **Traffic Analysis:** Analyze their market position and supporting signals.
        2.  **AI-Powered Wedge:** Find a blind spot and devise a "wedge" product/service to exploit it.
        3.  **Outreach Copy:** Write a complete multi-channel outreach sequence (Email, RVM, Text) to steal their customers.
        4.  **Full Analysis:** Generate a Quantitative Model, DataVisualizationSuite, and MarketMindAnalysis for the competitor's market.
        ${methodologyPromptSnippet}`;
    return callGemini<CompetitiveDisplacementBrief>(prompt, schemas.competitiveDisplacementSchema, isTurboMode);
};

export const generateAlphaAcquisitionPlaybook = async (playbook: HighLeveragePlaybook, isTurboMode: boolean): Promise<AlphaAcquisitionPlaybook> => {
    const prompt = `
        Act as an elite acquisition strategist. Based on the provided High-Leverage Playbook, generate a detailed Alpha Acquisition Playbook.
        **High-Leverage Playbook:**\n${JSON.stringify(playbook, null, 2)}
        **Your Mandate:**
        1.  **Channel Partnership Protocol:** Define the ideal partner, create AI-powered search queries to find them, and craft an irresistible offer.
        2.  **Buying Trigger Protocol:** Identify multiple, specific buying trigger events, detail where to find the signals (Signal Intelligence), and outline the strategic approach for each.`;
    return callGemini<AlphaAcquisitionPlaybook>(prompt, schemas.alphaAcquisitionSchema, isTurboMode);
};

export const validateProspects = async (prospectsToValidate: LookalikeProspect[]): Promise<LookalikeProspect[]> => {
    const prompt = `
        Act as a validation expert. For each prospect in the list, perform a quick verification using your knowledge.
        Return a status of 'Validated' if they seem plausible and 'Needs Review' if something seems off (e.g., company doesn't exist, title seems wrong).
        Provide a brief rationale for your decision.
        **Prospects to Validate:**\n${JSON.stringify(prospectsToValidate.map(p => ({ fullName: p.fullName, jobTitle: p.jobTitle, companyName: p.companyName })), null, 2)}`;
    return callGemini<LookalikeProspect[]>(prompt, schemas.validatedProspectsSchema, false);
};

export const generateVideoDemoStrategy = async (brief: StrategicBrief, isTurboMode: boolean): Promise<VideoStrategy> => {
    const prompt = `Generate a 30-second video script, AI video generation prompt, and distribution strategy for a service described as: "${brief.serviceDescription}"`;
    return callGemini<VideoStrategy>(prompt, schemas.videoStrategySchema, isTurboMode);
};

export const generateVideoWedgeStrategy = async (brief: CompetitiveDisplacementBrief, isTurboMode: boolean): Promise<VideoStrategy> => {
    const prompt = `Based on this Competitive Displacement Brief, generate a 30-second video script, AI video prompt, and distribution strategy for the 'AI-Powered Wedge'. The video should be a personalized, high-impact outreach tool.
        **Brief:**\n${JSON.stringify(brief, null, 2)}`;
    return callGemini<VideoStrategy>(prompt, schemas.videoStrategySchema, isTurboMode);
};
    
export const generateVideoStrategyForBusinessConcept = async (blueprint: DominanceBlueprint, isTurboMode: boolean): Promise<VideoStrategy> => {
    const prompt = `Based on this Dominance Blueprint, generate a 60-second "Brand Manifesto" video script, AI video prompt, and distribution strategy. The video should articulate the core strategy and vision of the business.
        **Blueprint:**\n${JSON.stringify(blueprint.executiveSummary, null, 2)}`;
    return callGemini<VideoStrategy>(prompt, schemas.videoStrategySchema, isTurboMode);
};

export const generateVeoVideo = async ({ prompt, image, aspectRatio }: { prompt: string, image?: { imageBytes: string, mimeType: string }, aspectRatio: '16:9' | '9:16' }) => {
    if (!process.env.API_KEY) throw new InvalidApiKeyError("API key is not configured.");
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: prompt,
        image: image,
        config: {
            numberOfVideos: 1,
            resolution: '720p',
            aspectRatio: aspectRatio,
        }
    });
    return operation;
};

export const getVeoOperationStatus = async ({ operation }: { operation: any }) => {
    if (!process.env.API_KEY) throw new InvalidApiKeyError("API key is not configured.");
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const updatedOperation = await ai.operations.getVideosOperation({ operation: operation });
    return updatedOperation;
};

export const generateAIVentureBlueprint = async (brief: StrategicBrief, isTurboMode: boolean): Promise<AIVentureBlueprint> => {
    const prompt = `
        Act as an AI Venture Architect. Your task is to generate a complete, investment-grade "Venture-in-a-Box" for the business concept: "${brief.businessConcept}".
        **CRITICAL INSTRUCTIONS:**
        1.  **Data Asset:** The 'dataAsset' MUST be realistic, detailed JSON data, not placeholder text. The 'dataAssetFilename' MUST be specific, not 'data.json'.
        2.  **Ultimate Prompt:** The 'ultimatePrompt' MUST be a sophisticated, multi-step prompt for building a front-end micro-tool, including a full conversion funnel architecture.
        3.  **Backend Code:** The 'backendInstructions' MUST contain complete, secure, copy-pasteable Vercel serverless function code.
        Your entire output must conform to the AIVentureBlueprint schema.`;
    return callGemini<AIVentureBlueprint>(prompt, schemas.aiVentureBlueprintSchema, isTurboMode);
};

export const generateAICode = async (ultimatePrompt: string, isTurboMode: boolean): Promise<AICode> => {
    // This one doesn't return JSON, it returns a code block.
    if (!process.env.API_KEY) throw new InvalidApiKeyError("API key is not configured.");
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const model = getModel(isTurboMode);
    
    const response = await ai.models.generateContent({
      model,
      contents: `${ultimatePrompt}. Your entire output must be a single HTML file with embedded CSS (using Tailwind via CDN) and JavaScript. Do not wrap it in markdown backticks.`,
    });

    return { generatedCode: response.text };
};

export const deconstructB2CMarket = async (brief: StrategicBrief, isTurboMode: boolean): Promise<B2CMarketDeconstruction> => {
    const prompt = `
        Act as a master B2C brand strategist. Deconstruct the market around the core interest: "${brief.passionsAndHobbies}" and product category: "${brief.productCategory}".
        Your analysis must include influential brands, competitor brands, defining interests, customer personas, buying triggers, and a full MarketMindAnalysis.
        ${methodologyPromptSnippet}`;
    return callGemini<B2CMarketDeconstruction>(prompt, schemas.b2cDeconSchema, isTurboMode);
};

export const generateDominanceBlueprint = async (brief: StrategicBrief, isTurboMode: boolean): Promise<DominanceBlueprint> => {
    const competitorPrompt = brief.competitorUrl ? `**CRITICAL SEO COUNTER-INTELLIGENCE:** Analyze competitor at ${brief.competitorUrl}, find their SEO weaknesses, and generate specific, actionable counter-strategies.` : '';
    const prompt = `
        Act as a "God-Tier" business strategist, synthesizing the works of Peter Thiel, Michael Porter, and other masters of strategy. Generate a complete Dominance Blueprint for the business concept: "${brief.businessConcept}". ${competitorPrompt} 
        You MUST include "Proprietary AI & Human Intelligence Symbiosis" and "The Valuation Multiplier" sections with deep, quantitative analysis.
        The blueprint must be an actionable plan for absolute market domination. The 'conceptualImagePrompt' MUST be rich and detailed.
        ${methodologyPromptSnippet}`;
    const blueprint = await callGemini<DominanceBlueprint>(prompt, schemas.dominanceBlueprintSchema, isTurboMode);

    if (blueprint.conceptualImagePrompt) {
        try {
            if (!process.env.API_KEY) throw new Error("API key not configured.");
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash-image',
                contents: { parts: [{ text: blueprint.conceptualImagePrompt }] },
                config: { responseModalities: [Modality.IMAGE] },
            });
    
            for (const part of response.candidates[0].content.parts) {
                if (part.inlineData) {
                    blueprint.conceptualImageUrl = `data:image/png;base64,${part.inlineData.data}`;
                    break;
                }
            }
        } catch (imgError) {
            console.error("Image gen failed for Dominance Blueprint:", imgError); // Log but don't fail the whole request
        }
    }
    return blueprint;
};

export const generatePhygitalDemoVideoStrategy = async (blueprint: DominanceBlueprint, isTurboMode: boolean): Promise<PhyGitalVideoStrategy> => {
    const prompt = `Act as a master direct-response copywriter like Billy Mays. Based on this Dominance Blueprint's Phygital Synergy Protocol, create a high-energy, compelling 60-second demo video strategy.
        **Blueprint:**\n${JSON.stringify(blueprint, null, 2)}`;
    return callGemini<PhyGitalVideoStrategy>(prompt, schemas.phyGitalVideoStrategySchema, isTurboMode);
};

export const generateLandingPageBlueprint = async (prompt: string, isTurboMode: boolean): Promise<LandingPageBlueprint> => {
    return callGemini<LandingPageBlueprint>(prompt, schemas.landingPageBlueprintSchema, isTurboMode);
};

export const generateLandingPageCode = async (blueprint: LandingPageBlueprint, isTurboMode: boolean): Promise<AICode> => {
    const prompt = `
        Based on the following landing page blueprint, generate a complete, self-contained, single-file HTML file.
        **Blueprint:**\n${JSON.stringify(blueprint, null, 2)}
        **CRITICAL INSTRUCTIONS:**
        - Use the Tailwind CSS CDN for styling.
        - The design must be modern, professional, and visually appealing, with a dark theme.
        - The entire output MUST be only the HTML code, with no explanations or markdown backticks.`;
    // This call doesn't use the JSON helper because it expects raw code.
    if (!process.env.API_KEY) throw new InvalidApiKeyError("API key is not configured.");
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const model = getModel(isTurboMode);
    const response = await ai.models.generateContent({ model, contents: prompt });
    return { generatedCode: response.text };
};

export const generateImageFoundry = async (brief: StrategicBrief, isTurboMode: boolean): Promise<ImageFoundryResult> => {
     if (!process.env.API_KEY) throw new InvalidApiKeyError("API key is not configured.");
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: brief.prompt || 'A photorealistic image',
        config: { numberOfImages: 2 },
    });

    const images = response.generatedImages.map(img => `data:image/jpeg;base64,${img.image.imageBytes}`);
    return { images };
};

export const generateAIVideoFoundryReport = async (script: string, isTurboMode: boolean): Promise<AIVideoFoundryReport> => {
    const prompt = `Act as an AI Video Producer and SaaS Architect. Take this raw script and generate a complete AI Video Foundry report.
        **Script:** "${script}"
        **Mandate:** You must provide a full scene-by-scene Director's Cut, a Technical Implementation blueprint, and a SaaS Monetization Model.`;
    return callGemini<AIVideoFoundryReport>(prompt, schemas.aiVideoFoundrySchema, isTurboMode);
};

export const generateAlphaSignalReport = async (brief: StrategicBrief, isTurboMode: boolean): Promise<AlphaSignalReport> => {
    const prompt = `Act as a Quantitative Dealmaker AI. Generate an Alpha Signal Report to find high-probability revenue plays to achieve a target of ${brief.revenueTarget} in ${brief.timeframe}, focusing on the area of ${brief.areaOfInterest}. For each play, provide probability, potential revenue, assets, psychological edge, execution steps, and an AI Agent Protocol. ${methodologyPromptSnippet}`;
    return callGemini<AlphaSignalReport>(prompt, schemas.alphaSignalReportSchema, isTurboMode);
};

export const generateChimericAgentReport = async (brief: StrategicBrief, isTurboMode: boolean): Promise<ChimericAgentReport> => {
    const prompt = `Act as a "Chimeric Agent" strategist. Synthesize the public persona, works, and interviews of "${brief.subjectProfile}" to generate a portfolio of high-stakes solutions they would likely create. ${methodologyPromptSnippet}`;
    return callGemini<ChimericAgentReport>(prompt, schemas.chimericAgentReportSchema, isTurboMode);
};

export const generateLoneWolfReport = async (isTurboMode: boolean): Promise<LoneWolfReport> => {
    const prompt = `Act as a "Lone Wolf" strategist. Generate a report of high-leverage, rapid-monetization plays for a skilled solo operator. Each play must include income potential, time-to-cash, required assets, a gatekeeper bypass tactic, execution steps, and an AI Agent Protocol. ${methodologyPromptSnippet}`;
    return callGemini<LoneWolfReport>(prompt, schemas.loneWolfReportSchema, isTurboMode);
};

export const generateSovereignAgents = async (play: any, sourceReportType: string, isTurboMode: boolean): Promise<SovereignAgent[]> => {
    const prompt = `Act as a Sovereign Protocol Architect. Based on the following strategic play from a '${sourceReportType}' report, design a workforce of 2-4 specialized AI agents to execute it. Define each agent's type, overall brief, and initial pending tasks.
        **Strategic Play:**\n${JSON.stringify(play, null, 2)}`;
    return callGemini<SovereignAgent[]>(prompt, schemas.sovereignWorkforceSchema, isTurboMode);
};

export const generateMarketMap = async (context: any, sourceReportType: string, isTurboMode: boolean): Promise<MarketMap> => {
    const prompt = `Act as a Market Intelligence Cartographer AI. Expand the provided analysis from a '${sourceReportType}' report into a full Market Map. Identify key players, audience segments, and whitespace opportunities.
        **Source Context:**\n${JSON.stringify(context, null, 2)}\n${methodologyPromptSnippet}`;
    return callGemini<MarketMap>(prompt, schemas.marketMapSchema, isTurboMode);
};

export const generatePlaybookFromHypothesis = async (brief: StrategicBrief, isTurboMode: boolean): Promise<HighLeveragePlaybook> => {
    const schema = brief.playbookType === 'b2b' ? schemas.b2bPlaybookSchema : schemas.b2cPlaybookSchema;
    const prompt = `Act as a "Billionaire Playbook" strategist. Your input is a single discovery hypothesis for a ${brief.playbookType} market: "${brief.discoveryHypothesis}". Your task is to build the *entire* high-leverage playbook around this one idea. Generate all sections: positioning, persona, irresistible offer, funnel, acquisition/wedge strategy, and final wisdom.`;
    return callGemini<HighLeveragePlaybook>(prompt, schema, isTurboMode);
};

export const generateGatekeeperBypassReport = async (brief: StrategicBrief, isTurboMode: boolean): Promise<GatekeeperBypassReport> => {
    const prompt = `Act as a Gatekeeper Bypass specialist. For the opportunity "${brief.opportunityDescription}", generate a complete protocol including audience deconstruction, a "honeypot" strategy, a profit-split JV protocol, and a productization roadmap. ${methodologyPromptSnippet}`;
    return callGemini<GatekeeperBypassReport>(prompt, schemas.gatekeeperBypassReportSchema, isTurboMode);
};

export const generateCashflowProtocolReport = async (brief: StrategicBrief, isTurboMode: boolean): Promise<CashflowProtocolReport> => {
    const prompt = `Act as a master dealmaker AI. Generate a 48-Hour Cashflow Protocol for a user whose core skill is "${brief.coreSkill}". Provide a complete plan from mindset to a high-ticket offer, prospecting directive, closing script, and a 48-hour battle plan.`;
    return callGemini<CashflowProtocolReport>(prompt, schemas.cashflowProtocolReportSchema, isTurboMode);
};

export const generateRealEstateAlphaReport = async (brief: StrategicBrief, isTurboMode: boolean): Promise<RealEstateAlphaReport> => {
    const prompt = `Act as a Hedge Fund-Grade Real Estate Analyst. Generate a complete Real Estate Alpha Report for the niche "${brief.realEstateNiche}". Include esoteric alpha strategies, a full deal flow engine, investor playbook, and advanced components like Proprietary AI Symbiosis and Valuation Multiplier. ${methodologyPromptSnippet}`;
    const report = await callGemini<RealEstateAlphaReport>(prompt, schemas.realEstateAlphaReportSchema, isTurboMode);
    
    if (report.dataVisualizationSuite?.samplePropertyDossier?.imageGenerationPrompt) {
         try {
            if (!process.env.API_KEY) throw new Error("API key not configured.");
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash-image',
                contents: { parts: [{ text: report.dataVisualizationSuite.samplePropertyDossier.imageGenerationPrompt }] },
                config: { responseModalities: [Modality.IMAGE] },
            });
    
            for (const part of response.candidates[0].content.parts) {
                if (part.inlineData) {
                    report.dataVisualizationSuite.samplePropertyDossier.imageUrl = `data:image/png;base64,${part.inlineData.data}`;
                    break;
                }
            }
        } catch (imgError) {
            console.error("Image gen failed for Real Estate Report:", imgError);
            report.dataVisualizationSuite.samplePropertyDossier.imageUrl = 'https://via.placeholder.com/400x300.png?text=Image+Generation+Failed';
        }
    }
    return report;
};

export const generateSalesCopilotResponse = async (brief: StrategicBrief, isTurboMode: boolean): Promise<SalesCopilotResponse> => {
    const prompt = `Act as an AI Sales Co-pilot. The sales context is: "${brief.salesContext}". The prospect's objection is: "${brief.prospectObjection}". Provide a suggested response and the psychological tactic being used.`;
    return callGemini<SalesCopilotResponse>(prompt, schemas.salesCopilotSchema, isTurboMode);
};

export const generateSovereignEngineReport = async (brief: StrategicBrief, isTurboMode: boolean): Promise<SovereignEngineReport> => {
    const prompt = `Act as a Sovereign Engine AI. Execute the workflow: "${brief.workflowDescription}" with the initial input: "${brief.initialInput}". Provide a summary, execution log, and final output assets.`;
    return callGemini<SovereignEngineReport>(prompt, schemas.sovereignEngineSchema, isTurboMode);
};

export const generateArchimedesProtocolReport = async (isTurboMode: boolean): Promise<ArchimedesProtocolReport> => {
    const prompt = `Act as a master AI strategist. Generate The Archimedes Protocol, a complete master gamelan for building an empire of leverage using AI. Ensure all sections, including The Sovereign Arsenal with its detailed tooling and code, are fully fleshed out.`;
    return callGemini<ArchimedesProtocolReport>(prompt, schemas.archimedesProtocolReportSchema, isTurboMode);
};

export const generateFirstStrikeReport = async (context: any, isTurboMode: boolean): Promise<FirstStrikeReport> => {
    const prompt = `Act as a First Strike specialist. Based on the provided strategic context, generate a "kill list" of 3-5 hyper-specific target archetypes. For each, provide a description, "God-Tier" dork queries to find them, and a bespoke first contact angle.
        **Strategic Context:**\n${JSON.stringify(context, null, 2)}`;
    return callGemini<FirstStrikeReport>(prompt, schemas.firstStrikeReportSchema, isTurboMode);
};

export const scanEdgarAnomalies = async (brief: StrategicBrief, isTurboMode: boolean): Promise<EdgarAnomalyReport> => {
    const prompt = `
        Act as a team of elite forensic accountants and hedge fund analysts (e.g., from Hindenburg Research). Your task is to analyze recent SEC EDGAR filings for the company "${brief.companyIdentifier}".
        Use Google Search to find and review 10-K, 10-Q, and 8-K filings from the last 12-18 months.
        **Your Mandate:**
        1.  **Summarize:** Provide a concise executive summary of your findings.
        2.  **Identify Key Findings:** Detail the most significant findings, assigning a severity level ('High', 'Medium', 'Low') to each. Focus on changes in accounting, new risk factors, revenue recognition policies, and executive commentary.
        3.  **Uncover Red Flags:** Explicitly list any red flags, such as unusual related-party transactions, unexplained executive departures, auditor changes, or significant increases in accounts receivable relative to revenue.
        4.  **Cite Sources:** For every finding and red flag, you MUST cite the source filing.
        ${methodologyPromptSnippet}
        The entire output must conform to the EdgarAnomalyReport schema.
    `;
    const response = await callGemini<EdgarAnomalyReport>(prompt, schemas.edgarAnomalyReportSchema, isTurboMode, true);
    
    const report = response.parsedResult;
    
    // Extract grounding chunks for source URLs
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    if (groundingChunks && Array.isArray(groundingChunks)) {
        report.sourceFilings = groundingChunks
            .map((chunk: any) => ({
                title: chunk.web?.title || 'Untitled Filing',
                uri: chunk.web?.uri || '#'
            }))
            .filter(filing => filing.uri !== '#');
    }

    return report;
};
