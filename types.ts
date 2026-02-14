
export interface BuyingTrigger {
  trigger: string;
  implication: string;
}

export interface Motivation {
    driver: string;
    description: string;
    purchasingImplication: string;
}

export interface Demographics {
  ageRange: string;
  incomeLevel: string;
  commonLocations: string[];
}

export interface Psychographics {
  interests: string[];
  motivations: Motivation[];
  onlineBehavior: string[];
  dataSignals: string[];
  buyingTriggers: BuyingTrigger[];
}

export interface QuantitativeModel {
    decisionScoreFormula: string;
    variableDefinitions: {
        variable: string;
        definition: string;
    }[];
    propertyTests: {
        testName: string;
        description: string;
    }[];
    experimentPlan: {
        hypothesis: string;
        test: string;
        metric: string;
        successCondition: string;
    };
    addToJson: {
        description: string;
        jsonOutput: string;
    };
}

export interface DecisionDecompositionPoint {
    label: string;
    value: number;
}

export interface AngleUpliftCell {
    segment: string;
    angle: string;
    uplift: number;
}

export interface DataVisualizationSuiteForQuant {
    decisionDecomposition: DecisionDecompositionPoint[];
    angleUplift: AngleUpliftCell[];
    calibration: {
        title: string;
        description: string;
    };
}

export interface HeroVariant {
    angle: string;
    headline: string;
    adHook: string;
}

export interface PsycholinguisticRoutingEngine {
    routingLogic: string;
    heroVariants: HeroVariant[];
}

export interface EngineeringWedge {
    toolConcept: string;
    valueProp: string;
    demonstrationOfPower: string;
}

export interface SharedProfile {
  commonIndustries: string[];
  commonJobFunctions: string[];
  commonCompanySizes: string[];
  inferredPainPoints: string[];
  summary: string;
  quantitativeModel: QuantitativeModel;
  dataVisualizationSuite: DataVisualizationSuiteForQuant;
  demographics: Demographics;
  psychographics: Psychographics;
  engineeringWedge: EngineeringWedge;
  methodology?: string[];
}

export interface LookalikeProspect {
  fullName: string;
  jobTitle: string;
  companyName: string;
  rationale: string;
  demonstrationOfPower: string; // Specific value-first action
  linkedinSearchQuery: string;
  googleDorkQuery: string;
  validationStatus?: 'Validated' | 'Needs Review';
  validationRationale?: string;
}

export interface AnalysisResult {
  sharedProfile: SharedProfile;
  lookalikeProspects: LookalikeProspect[];
}

export interface DiscoveredAudience {
  audienceName: string;
  summary: string;
  quantitativeModel: QuantitativeModel;
  dataVisualizationSuite: DataVisualizationSuiteForQuant;
  demographics: Demographics;
  psychographics: Psychographics;
  engineeringWedge: EngineeringWedge;
  methodology?: string[];
  marketSizeEstimate?: string;
  urgencyLevel?: string;
}

export interface B2CPsychographics {
    definingInterests: string[];
    passionsAndHobbies: string[];
    mediaConsumptionHabits: string[];
    influencersTheyTrust: string[];
    b2cBuyingTriggers: BuyingTrigger[];
}

export interface B2CDiscoveredAudience {
    audienceName: string;
    summary: string;
    quantitativeModel: QuantitativeModel;
    dataVisualizationSuite: DataVisualizationSuiteForQuant;
    demographics: Demographics;
    psychographics: B2CPsychographics;
    engineeringWedge: EngineeringWedge;
    methodology?: string[];
    marketSizeEstimate?: string;
    urgencyLevel?: string;
}

export interface MarketMindAnalysis {
    dominantEmotionalDrivers: { emotion: string; weight: number; rationale: string; }[];
    hotButtonKeywords: { keyword: string; context: string; }[];
    psycholinguisticRoutingEngine: PsycholinguisticRoutingEngine;
}

export interface GauntletChecklist {
    isAspirin: boolean;
    isStarvingCrowd: boolean;
    isBigEnough: boolean;
    isReachable: boolean;
    isUrgent: boolean;
    canSellHighPrice: boolean;
    hasBackEnd: boolean;
    isTollbooth: boolean;
    isUnique: boolean;
    isGrowing: boolean;
}

export interface SalesPitchAsset {
    pitchPersona: string;
    pitchScript: string;
    videoScenePrompt: string;
}

export interface OpportunityBrief {
    gauntletVerdict: {
        passes: boolean;
        summary: string;
        checklist: GauntletChecklist;
    };
    starvingCrowd: {
        name: string;
        description: string;
    };
    aspirinProblem: {
        problem: string;
        implications: string;
    };
    aiPoweredSolution: {
        solutionName: string;
        description: string;
        irresistibleOffer: string;
        resultsInAdvanceMechanism: {
            name: string;
            description: string;
        };
        aiAutomationProtocol: {
            protocol: string;
            rationale: string;
        };
        salesPitchAsset: SalesPitchAsset;
    };
    fastestPathToCash: {
        channel: string;
        rationale: string;
    };
    asymmetricJVProtocol: {
        idealPartnerProfile: string;
        valueProposition: string;
        outreachAngle: string;
    };
    businessInABoxAngle: {
        opportunityName: string;
        targetBuyer: string;
        salesPitch: string;
    };
    mentalModelApplicable: {
        model: string;
        rationale: string;
    };
    quantitativeModel: QuantitativeModel;
    dataVisualizationSuite: DataVisualizationSuiteForQuant;
    urgencyTriggers?: string[];
    marketMindAnalysis: MarketMindAnalysis;
    methodology?: string[];
    marketSizeEstimate?: string;
    urgencyLevel?: string;
}

export interface ScoredProspect {
  prospectInfo: string;
  fitScore: number;
  rationale: string;
}

export interface PricingTier {
    name: string;
    pricePerMonth: string;
    description: string;
    features: string[];
}

export interface PricingModel {
    tiers: PricingTier[];
    additionalCharges?: string;
}

export interface ProductIdea {
    ideaName: string;
    description: string;
    profitPotential: string;
    financialNarrative: string;
    aiLeveragePoint: string;
    pricingModel: PricingModel;
    monetizationPathways: string[];
}

export interface LeadSourceProtocol {
    sourcePlatform: string;
    filteringCriteria: string[];
    rationale: string;
}

export interface MonetizationStrategy {
    coreOpportunity: string;
    productIdeas: ProductIdea[];
    go_to_market_strategy: string[];
    leadSourceProtocol: LeadSourceProtocol[];
}

export interface DataFeasibilityAnalysis {
    feasibilityScore: 'High' | 'Medium' | 'Low' | 'Very Low';
    rationale: string;
    potentialSources: { name: string; type: 'API' | 'Web Scraping' | 'Public Dataset'; notes: string; }[];
    recommendation: string;
}

export interface AISalesAgent {
    persona: string;
    triggerLogic: string;
    openingScript: string;
    knowledgeBasePrompt: string;
}

export interface AIVentureBlueprint {
    validatedOpportunity: {
        starvingCrowd: string;
        aspirinProblem: string;
        coreValueProposition: string;
    };
    resultsInAdvanceTool: {
        toolName: string;
        description: string;
        dataAssetFilename: string;
        dataAsset: string;
    };
    dataFeasibilityAnalysis: DataFeasibilityAnalysis;
    leadCaptureMechanism: {
        strategy: string;
        implementation: string;
    };
    aiSalesAgent: AISalesAgent;
    backendInstructions: {
        language: string;
        filePath: string;
        code: string;
        deploymentSteps: string[];
    };
    monetizationModel: {
        fullSolutionName: string;
        description: string;
    };
    ultimatePrompt: string;
    methodology?: string[];
}

export interface AICode {
    generatedCode: string;
}

export interface ImageFoundryResult {
    images: string[];
}

export interface SalesCopilotResponse {
    suggestedResponse: string;
    psychologicalTactic: string;
}

export interface SovereignEngineReport {
    workflowSummary: string;
    executionLog: { step: number; action: string; status: string }[];
    finalOutput: { assetName: string; content: string }[];
}

export interface StrategicBrief {
    analysisType: 'b2b' | 'b2c' | 'starvingCrowd' | 'competitiveDisplacement' | 'veoVideo' | 'videoStrategy' | 'aiVentureArchitect' | 'b2cDecon' | 'dominanceBlueprint' | 'alphaSignal' | 'chimericAgent' | 'loneWolf' | 'b2bPlaybook' | 'gatekeeperBypass' | 'cashflowProtocol' | 'realEstateAlpha' | 'imageFoundry' | 'salesCopilot' | 'sovereignEngine' | 'archimedesProtocol' | 'aiVideoFoundry' | 'edgarAnomaly';
    contextualUrl?: string;
    serviceDescription?: string;
    businessConcept?: string;
    opportunityDescription?: string;
    revenueTarget?: string;
    timeframe?: string;
    areaOfInterest?: string;
    subjectProfile?: string;
    coreSkill?: string;
    prompt?: string;
    script?: string;
    salesContext?: string;
    prospectObjection?: string;
    workflowDescription?: string;
    initialInput?: string;
    playbookType?: 'b2b' | 'b2c';
    discoveryHypothesis?: string;
    realEstateNiche?: 'taxDeeds' | 'probate' | 'preForeclosure' | 'postForeclosure' | 'commercialFlips' | 'partitions' | 'eminentDomain' | 'hoaLiens';
    customInfluences?: string;
    uploadedData?: string;
    strategicLens?: string;
    customStrategicLens?: string;
    companyIdentifier?: string;
    goal?: 'discover' | 'expand';
    industry?: string;
    prospectList?: string;
    competitorUrl?: string;
    productCategory?: string;
    influentialBrands?: string;
    customerPersonas?: string;
    competitorBrands?: string;
    definingInterests?: string;
    passionsAndHobbies?: string;
    influencersTheyTrust?: string;
    knownB2CTriggers?: { trigger: string; implication: string; }[];
    targetDemographic?: string;
}

export interface ClientAcquisitionEngine {
    tractionChannelAnalysis: {
        channel: string;
        rationale: string;
    }[];
    dream100Protocol: {
        targetDescription: string;
         rationale: string;
    }[];
    strategicPartnershipProtocol: {
        idealPartnerProfile: string;
        irresistibleOffer: string;
        outreachAngle: string;
    };
    aiAgentExecutionProtocol: {
        protocol: string;
        rationale: string;
    };
}

export interface OutreachAutomationProtocol {
    agentPersona: string;
    channel: string;
    messageTemplates: {
        connectionRequest: string;
        firstMessage: string;
    };
    personalizationLogic: string;
}

export interface PreeminenceProtocol {
    authorityAngle: string;
    trustedAdvisorStrategy: string;
    valueFirstMechanism: string;
}

interface BasePlaybook {
    positioningStatement: string;
    brandingPersona: string;
    idealClientProfile: string[];
    irresistibleOffer: {
        offerName: string;
        pricePoint: string;
        components: string[];
        salesPitchAsset: SalesPitchAsset;
    };
    marketingFunnel: string[];
    engineeringWedge: EngineeringWedge;
    preeminenceProtocol: PreeminenceProtocol;
    finalWisdom: string;
}

export interface B2BHighLeveragePlaybook extends BasePlaybook {
    searchAndAcquisitionProtocol: {
        alphaSignal: string;
        leveragePoint: string;
        protocolSteps: string[];
    };
    clientAcquisitionEngine: ClientAcquisitionEngine;
    outreachAutomationProtocol?: OutreachAutomationProtocol;
}

export interface AsymmetricWedgeStrategy {
    targetMicroTribe: string;
    asymmetricWedge: {
        wedgeType: 'Product' | 'Media' | 'Community';
        idea: string;
        rationale: string;
    };
    infiltrationPlan: string[];
}

export interface B2CHighLeveragePlaybook extends BasePlaybook {
    asymmetricWedgeStrategy: AsymmetricWedgeStrategy;
}

export type HighLeveragePlaybook = B2BHighLeveragePlaybook | B2CHighLeveragePlaybook;

export interface TrafficAnalysis {
    marketPosition: string;
    supportingSignals: string[];
}

export interface AIPoweredWedge {
    blindSpot: string;
    wedgeIdea: string;
    wedgeDescription: string;
}

export interface OutreachCopy {
    subjectLine: string;
    body: string;
    rvmScript: string;
    textMessage: string;
}

export interface CompetitiveDisplacementBrief {
    trafficAnalysis: TrafficAnalysis;
    aiPoweredWedge: AIPoweredWedge;
    outreachCopy: OutreachCopy;
    quantitativeModel: QuantitativeModel;
    dataVisualizationSuite: DataVisualizationSuiteForQuant;
    marketMindAnalysis: MarketMindAnalysis;
    methodology?: string[];
    marketSizeEstimate?: string;
}

export interface VideoStrategy {
    script: { scene: number; visual: string; voiceover: string; }[];
    videoGenerationPrompt: string;
    distributionStrategy: string;
}

export interface ChannelPartnershipProtocol {
    idealPartnerProfile: string;
    aiPoweredSearchQueries: string[];
    irresistiblePartnershipOffer: string;
}

export interface BuyingTriggerProtocol {
    triggerEvent: string;
    signalIntelligence: string;
    strategicApproach: string;
}

export interface AlphaAcquisitionPlaybook {
    channelPartnershipProtocol: ChannelPartnershipProtocol;
    buyingTriggerProtocol: BuyingTriggerProtocol[];
}

export interface B2CMarketDeconstruction {
    influentialBrands: string[];
    competitorBrands: string[];
    definingInterests: string[];
    customerPersonas: { name: string; description: string; }[];
    b2cBuyingTriggers: BuyingTrigger[];
    marketMindAnalysis: MarketMindAnalysis;
    methodology?: string[];
}

export interface UnfairAdvantageSalesProtocol {
    agoraAngle: {
        marketSophisticationLevel: string;
        headlineAndHook: string;
        coreBodyCopyAngle: string;
    };
    belfortStraightLine: {
        openingScript: string;
        intelligenceGatheringQuestions: string[];
        transitionToPresentation: string;
    };
    fladlienOfferStack: {
        coreOffer: string;
        premiumBonuses: { name: string; value: string; }[];
        riskReversal: string;
        urgencyDriver: string;
    };
    bleedingNeckQualification: {
        filterQuestions: string[];
        rationale: string;
    };
}

export interface SEOCompetitorAnalysis {
    competitorUrl: string;
    weaknesses: {
        weakness: string;
        explanation: string;
    }[];
    counterStrategies: {
        strategy: string;
        actionableSteps: string[];
    }[];
}

export interface AIPoweredSEOProtocol {
    keywordClusterAnalysis: {
        clusterName: string;
        keywords: string[];
        searchIntent: 'Informational' | 'Commercial' | 'Transactional' | 'Navigational';
    }[];
    contentVelocityPlan: {
        contentType: 'Blog Post' | 'Video Script' | 'Landing Page' | 'Tool';
        title: string;
        angle: string;
    }[];
    programmaticSEOAngle: {
        angleName: string;
        description: string;
    };
    highAuthorityBacklinkStrategy: {
        target: string;
        outreachAngle: string;
    };
    competitorAnalysis?: SEOCompetitorAnalysis;
}

export interface PhygitalSynergyProtocol {
    fieldOperatorToolkit: string[];
    dataFlywheelEffect: string;
}

export interface ValuationMultiplier {
    title: string;
    multipleExpansionEvent: string;
    valuationImpactAnalysis: {
        baseMultiple: string;
        premiumMultiples: { name: string; value: string; rationale: string }[];
        finalMultipleRange: string;
        exampleValuation: string;
    };
}

export interface ProprietaryAiSymbiosis {
    title: string;
    aiAdvancementCore: {
        description: string;
        teamComposition: string[];
        mission: string;
    };
    weaponizedMethodologies: {
        vertical: string;
        toolName: string;
        description: string;
        impact: string;
    }[];
    talentAcademyTransformation: {
        description: string;
        aiTutorsAndSimulators: {
            name: string;
            description: string;
        };
        aiPoweredVetting: string;
        impact: string;
    };
    aiOnlyProducts: {
        dataMoatStrategy: string;
        exampleProduct: {
            name: string;
            description: string;
            impact: string;
        };
    };
}

export interface DominanceBlueprint {
    executiveSummary: string;
    conceptualImagePrompt?: string;
    conceptualImageUrl?: string;
    marketForecast: {
        trend: string;
        rationale: string;
    }[];
    asymmetricDominationStrategy: {
        coreStrategy: string;
        rationale: string;
        cleverTactics: {
            tacticName: string;
            description: string;
        }[];
    };
    first100CustomersProtocol: string[];
    moatBuildingSequence: {
        phase: string;
        description: string;
    }[];
    aiAutomationProtocol: {
        protocol: string;
        rationale: string;
    };
    asymmetricJVProtocol: {
        idealPartnerProfile: string;
        valueProposition: string;
        outreachAngle: string;
    };
    consultingAngle: {
        positioningStatement: string;
        prospectPositioning: string;
        outreachAngle: string;
        pricingRecommendation: {
            tier: string;
            price: string;
            description: string;
        }[];
        salesPitchAsset: SalesPitchAsset;
    };
    unfairAdvantageSalesProtocol: UnfairAdvantageSalesProtocol;
    clientAcquisitionEngine: ClientAcquisitionEngine;
    phygitalSynergyProtocol?: PhygitalSynergyProtocol;
    aiPoweredSEOProtocol: AIPoweredSEOProtocol;
    proprietaryAiSymbiosis: ProprietaryAiSymbiosis;
    valuationMultiplier: ValuationMultiplier;
    methodology: string[];
}

export interface PhyGitalVideoStrategy {
    videoTitle: string;
    targetAudience: string;
    coreMessage: string;
    script: {
        scene: number;
        visual: string;
        voiceover: string;
        duration: string;
    }[];
    aiVideoPrompt: string;
    distributionPlan: string;
}

export interface LandingPageSection {
    sectionType: 'hero' | 'problem' | 'solution' | 'features' | 'socialProof' | 'callToAction' | 'faq';
    headline: string;
    subheadline?: string;
    body: string;
    ctaButtonText?: string;
}

export interface LandingPageBlueprint {
    pageTitle: string;
    sections: LandingPageSection[];
}

export interface AIVideoFoundryReport {
    title: string;
    directorsCut: {
        scene: number;
        script: string;
        visualPrompts: {
            type: 'Stock Footage' | 'Generative AI';
            prompt: string;
        }[];
        voiceoverScript: string;
        musicCue: string;
        overlayText: string;
    }[];
    technicalImplementation: {
        techStack: { name: string; rationale: string; }[];
        architecture: string[];
    };
    saasMonetizationModel: {
        pricingTiers: {
            name: string;
            price: string;
            description: string;
        }[];
        go_to_market_strategy: string[];
    };
}

export interface RevenuePlay {
    playName: string;
    probabilityOfSuccess: {
        score: number;
        rationale: string;
    };
    potentialRevenue: string;
    requiredAssets: string[];
    psychologicalEdge: {
        principle: string;
        application: string;
    };
    executionSteps: string[];
    aiAgentProtocol: {
        protocol: string;
        rationale: string;
    };
}

export interface AlphaSignalReport {
    executiveSummary: string;
    revenuePlays: RevenuePlay[];
    methodology: string[];
}

export interface HighStakesSolution {
    solutionName: string;
    problemDomain: string;
    aiLeveragePoint: string;
    monetizationModel: string;
    firstTouchProtocol: {
        wedge: string;
        rationale: string;
    };
}

export interface ChimericAgentReport {
    subjectSynthesis: string;
    highStakesSolutions: HighStakesSolution[];
    methodology: string[];
}

export interface LoneWolfPlay {
    playName: string;
    incomePotential: string;
    timeToFirstCash: string;
    requiredAssets: string[];
    gatekeeperBypassTactic: {
        tactic: string;
        rationale: string;
    };
    executionSteps: string[];
    aiAgentProtocol: {
        protocol: string;
        rationale: string;
    };
}

export interface LoneWolfReport {
    executiveSummary: string;
    loneWolfPlays: LoneWolfPlay[];
    methodology: string[];
}

export interface GatekeeperBypassReport {
    targetAudienceDeconstruction: {
        profile: string;
        wateringHoles: string[];
        painPointsAndDesires: string[];
    };
    honeypotStrategy: {
        concept: string;
        honeypotIdeas: {
            name: string;
            description: string;
        }[];
        distributionPlan: string;
    };
    profitSplitJVProtocol: {
        idealPartnerProfile: string;
        irresistibleOffer: string;
        outreachScript: string;
    };
    productizationRoadmap: string[];
    methodology: string[];
}

export interface CashflowProtocolReport {
    mindsetCalibration: {
        corePrinciple: string;
        affirmation: string;
    };
    highTicketOffer: {
        offerName: string;
        pricePoint: string;
        coreComponents: string[];
        irresistibleBonuses: { name: string; value: string }[];
    };
    prospectingDirective: {
        idealClientProfile: string;
        killListQuery: string;
    };
    closingScript: {
        opening: string;
        painFindingQuestions: string[];
        solutionPresentation: string;
        close: string;
    };
    battlePlan48Hours: {
        hours0_6: string;
        hours7_24: string;
        hours25_48: string;
    };
    aiAgentProtocol: {
        protocol: string;
        rationale: string;
    };
}

export interface MarketDataPoint {
    county: string;
    leverageScore: number;
    medianPrice: number;
    foreclosureRate: number;
}
export interface MarketOpportunityChart {
    title: string;
    data: MarketDataPoint[];
}

export interface DealEconomicsChart {
    title: string;
    labels: string[];
    datasets: {
        label: string;
        data: number[];
    }[];
}

export interface SamplePropertyDossier {
    address: string;
    imageUrl: string;
    imageGenerationPrompt: string;
    stats: { label: string; value: string }[];
    investmentThesis: string;
    riskFactors: string[];
}

export interface DataVisualizationSuite {
    marketOpportunityChart: MarketOpportunityChart;
    dealEconomicsChart: DealEconomicsChart;
    samplePropertyDossier: SamplePropertyDossier;
}

export interface InvincibleCompanyFramework {
    exploitPortfolio: {
        title: string;
        summary: string;
    };
    explorePortfolio: {
        title: string;
        summary: string;
        opportunities: {
            name: string;
            description: string;
        }[];
    };
}

export interface OutreachScripts {
    sms: string;
    rvm: string;
    directMail: string;
}

export interface EsotericStrategy {
    name: string;
    source: string;
    strategy: string;
    outreachScripts: OutreachScripts;
}

export interface RealEstateAlphaReport {
    esotericAlpha: {
        title: string;
        description: string;
        strategies: EsotericStrategy[];
    };
    uploadedDataAnalysis?: {
        summary: string;
        insights: string[];
    };
    quantitativeModel: QuantitativeModel;
    dataVisualizationSuite: DataVisualizationSuite;
    invincibleCompanyFramework: InvincibleCompanyFramework;
    dealFlowEngine: {
        harvester: {
            stageSummary: string;
            tasks: {
                taskName: string;
                description: string;
            }[];
            output: string;
        };
        validator: {
            stageSummary: string;
            tasks: {
                taskName: string;
                description: string;
            }[];
            leverageScoringAlgorithm: {
                description: string;
                formula: string;
                factors: {
                    factor: string;
                    weight: string;
                    rationale: string;
                }[];
            };
            output: string;
        };
        dossier: {
            stageSummary: string;
            tasks: {
                taskName: string;
                description: string;
            }[];
            output: string;
        };
    };
    investorPlaybook: {
        title: string;
        steps: {
            stepName: string;
            description: string;
        }[];
    };
    proprietaryAiSymbiosis: ProprietaryAiSymbiosis;
    valuationMultiplier: ValuationMultiplier;
    aiAgentProtocol: {
        protocol: string;
        rationale: string;
    };
}

export interface EdgarAnomalyReport {
    companyName: string;
    summary: string;
    keyFindings: {
        finding: string;
        severity: 'High' | 'Medium' | 'Low';
        details: string;
    }[];
    redFlags: {
        flag: string;
        details: string;
    }[];
    sourceFilings: {
        title: string;
        uri: string;
    }[];
    methodology: string[];
}

export interface ToolingOption {
    name: string;
    rationale: string;
}

export interface ToolingStack {
    bestInClass: ToolingOption;
    costEffectiveAlternative: ToolingOption;
    freeOrOpenSource: ToolingOption;
}

export interface ArsenalProtocol {
    title: string;
    description: string;
    tooling: ToolingStack;
    serverlessFunctionCode: string;
    requiredEnvVars: { key: string; description: string }[];
    agentApiCallProtocol: string;
}

export interface ArchimedesProtocolReport {
    theMandate: {
        title: string;
        corePrinciple: string;
        affirmation: string;
    };
    theSovereignFoundry: {
        title: string;
        description: string;
        workflow: string[];
    };
    theAgentCSuite: {
        title: string;
        description: string;
        aiAgentProtocol: {
            protocol: string;
            rationale: string;
        };
    };
    theOperatorsCockpit: {
        title: string;
        description: string;
        yourRole: string[];
    };
    theSovereignArsenal: {
        title: string;
        description: string;
        communicationsProtocol: ArsenalProtocol;
        visionProtocol: ArsenalProtocol;
        dataAcquisitionProtocol: ArsenalProtocol;
        voiceIntelligenceProtocol: ArsenalProtocol;
        unconventionalToolsAndApis: {
            title: string;
            description: string;
            tools: {
                name: string;
                useCase: string;
                agentInteractionProtocol: string;
            }[];
        };
    };
}

export interface TargetDossier {
    archetypeDescription: string;
    godTierDorkQueries: string[];
    firstContactAngle: string;
}

export type FirstStrikeReport = TargetDossier[];

export interface SovereignTask {
    id: string;
    brief: string;
    status: 'Pending' | 'Waiting' | 'Executing' | 'Completed' | 'Failed';
    dependsOn?: string[];
    actionableOutput?: {
        type: 'copy' | 'prompt' | 'data' | 'integration' | 'microToolBlueprint';
        title: string;
        content: string;
        url?: string;
    }[];
    insight?: string;
    suggestedNextTask?: string;
}

export interface SovereignAgent {
    id: string;
    agentType: string;
    overallBrief: string;
    status: 'Idle' | 'Active' | 'Error';
    tasks: SovereignTask[];
}

export interface KeyPlayer {
    name: string;
    marketPosition: 'Leader' | 'Challenger' | 'Niche Specialist' | 'Emerging';
    summary: string;
}

export interface AudienceSegment {
    name: string;
    description: string;
    sizeEstimate: string;
}

export interface WhitespaceOpportunity {
    opportunityName: string;
    description: string;
    strategicAngle: string;
}

export interface MarketMap {
    executiveSummary: string;
    // FIX: Changed Player to KeyPlayer
    keyPlayers: KeyPlayer[];
    audienceSegments: AudienceSegment[];
    whitespaceOpportunities: WhitespaceOpportunity[];
    methodology: string[];
}

export interface ProjectResults {
  analysisResult: AnalysisResult | null;
  discoveryResult: DiscoveredAudience[] | null;
  b2cDiscoveryResult: B2CDiscoveredAudience[] | null;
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
  scoredProspectsResult: ScoredProspect[] | null;
  monetizationStrategy: MonetizationStrategy | null;
  playbook: HighLeveragePlaybook | null;
  alphaAcquisitionPlaybook: AlphaAcquisitionPlaybook | null;
  videoStrategy: VideoStrategy | null;
  businessVideoStrategy: VideoStrategy | null;
  phyGitalVideoStrategy: PhyGitalVideoStrategy | null;
  generatedCode: AICode | null;
  landingPageBlueprint: LandingPageBlueprint | null;
  landingPageCode: AICode | null;
  marketMap: MarketMap | null;
  salesCopilotReport: SalesCopilotResponse | null;
  sovereignEngineReport: SovereignEngineReport | null;
  archimedesProtocolReport: ArchimedesProtocolReport | null;
  firstStrikeReport: FirstStrikeReport | null;
  aiVideoFoundryReport: AIVideoFoundryReport | null;
  edgarAnomalyReport: EdgarAnomalyReport | null;
}

export interface Project {
    id: string;
    name: string;
    timestamp: number;
    brief: StrategicBrief;
    results: ProjectResults;
}
