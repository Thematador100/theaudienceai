import { Type } from "@google/genai";

// --- Basic Helpers ---
export const engineeringWedgeSchema = {
    type: Type.OBJECT,
    properties: {
        toolConcept: { type: Type.STRING },
        valueProp: { type: Type.STRING },
        demonstrationOfPower: { type: Type.STRING }
    },
    required: ['toolConcept', 'valueProp', 'demonstrationOfPower']
};

export const preeminenceProtocolSchema = {
    type: Type.OBJECT,
    properties: {
        authorityAngle: { type: Type.STRING },
        trustedAdvisorStrategy: { type: Type.STRING },
        valueFirstMechanism: { type: Type.STRING }
    },
    required: ['authorityAngle', 'trustedAdvisorStrategy', 'valueFirstMechanism']
};

export const pricingTierSchema = {
    type: Type.OBJECT,
    properties: {
        name: { type: Type.STRING },
        pricePerMonth: { type: Type.STRING },
        description: { type: Type.STRING },
        features: { type: Type.ARRAY, items: { type: Type.STRING } }
    },
    required: ['name', 'pricePerMonth', 'description', 'features']
};

export const salesPitchAssetSchema = {
    type: Type.OBJECT,
    properties: {
        pitchPersona: { type: Type.STRING },
        pitchScript: { type: Type.STRING },
        videoScenePrompt: { type: Type.STRING }
    },
    required: ['pitchPersona', 'pitchScript', 'videoScenePrompt']
};

export const psycholinguisticRoutingEngineSchema = {
    type: Type.OBJECT,
    properties: {
        routingLogic: { type: Type.STRING },
        heroVariants: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    angle: { type: Type.STRING },
                    headline: { type: Type.STRING },
                    adHook: { type: Type.STRING }
                },
                required: ['angle', 'headline', 'adHook']
            }
        }
    },
    required: ['routingLogic', 'heroVariants']
};

export const marketMindSchema = {
    type: Type.OBJECT,
    properties: {
        dominantEmotionalDrivers: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    emotion: { type: Type.STRING },
                    weight: { type: Type.NUMBER },
                    rationale: { type: Type.STRING }
                },
                required: ['emotion', 'weight', 'rationale']
            }
        },
        hotButtonKeywords: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    keyword: { type: Type.STRING },
                    context: { type: Type.STRING }
                },
                required: ['keyword', 'context']
            }
        },
        psycholinguisticRoutingEngine: psycholinguisticRoutingEngineSchema
    },
    required: ['dominantEmotionalDrivers', 'hotButtonKeywords', 'psycholinguisticRoutingEngine']
};

export const quantitativeModelSchema = {
    type: Type.OBJECT,
    properties: {
        decisionScoreFormula: { type: Type.STRING },
        variableDefinitions: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    variable: { type: Type.STRING },
                    definition: { type: Type.STRING }
                },
                required: ['variable', 'definition']
            }
        },
        propertyTests: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    testName: { type: Type.STRING },
                    description: { type: Type.STRING }
                },
                required: ['testName', 'description']
            }
        },
        experimentPlan: {
            type: Type.OBJECT,
            properties: {
                hypothesis: { type: Type.STRING },
                test: { type: Type.STRING },
                metric: { type: Type.STRING },
                successCondition: { type: Type.STRING }
            },
            required: ['hypothesis', 'test', 'metric', 'successCondition']
        },
        addToJson: {
            type: Type.OBJECT,
            properties: {
                description: { type: Type.STRING },
                jsonOutput: { type: Type.STRING }
            },
            required: ['description', 'jsonOutput']
        }
    },
    required: ['decisionScoreFormula', 'variableDefinitions', 'propertyTests', 'experimentPlan', 'addToJson']
};

export const dataVisualizationSuiteForQuantSchema = {
    type: Type.OBJECT,
    properties: {
        decisionDecomposition: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    label: { type: Type.STRING },
                    value: { type: Type.NUMBER }
                },
                required: ['label', 'value']
            }
        },
        angleUplift: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    segment: { type: Type.STRING },
                    angle: { type: Type.STRING },
                    uplift: { type: Type.NUMBER }
                },
                required: ['segment', 'angle', 'uplift']
            }
        },
        calibration: {
            type: Type.OBJECT,
            properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING }
            },
            required: ['title', 'description']
        }
    },
    required: ['decisionDecomposition', 'angleUplift', 'calibration']
};

// --- B2B Analysis ---
export const b2bAnalysisSchema = {
    type: Type.OBJECT,
    properties: {
        sharedProfile: {
            type: Type.OBJECT,
            properties: {
                commonIndustries: { type: Type.ARRAY, items: { type: Type.STRING } },
                commonJobFunctions: { type: Type.ARRAY, items: { type: Type.STRING } },
                commonCompanySizes: { type: Type.ARRAY, items: { type: Type.STRING } },
                inferredPainPoints: { type: Type.ARRAY, items: { type: Type.STRING } },
                summary: { type: Type.STRING },
                quantitativeModel: quantitativeModelSchema,
                dataVisualizationSuite: dataVisualizationSuiteForQuantSchema,
                demographics: {
                    type: Type.OBJECT,
                    properties: {
                        ageRange: { type: Type.STRING },
                        incomeLevel: { type: Type.STRING },
                        commonLocations: { type: Type.ARRAY, items: { type: Type.STRING } }
                    },
                    required: ['ageRange', 'incomeLevel', 'commonLocations']
                },
                psychographics: {
                    type: Type.OBJECT,
                    properties: {
                        interests: { type: Type.ARRAY, items: { type: Type.STRING } },
                        motivations: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    driver: { type: Type.STRING },
                                    description: { type: Type.STRING },
                                    purchasingImplication: { type: Type.STRING }
                                },
                                required: ['driver', 'description', 'purchasingImplication']
                            }
                        },
                        onlineBehavior: { type: Type.ARRAY, items: { type: Type.STRING } },
                        dataSignals: { type: Type.ARRAY, items: { type: Type.STRING } },
                        buyingTriggers: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    trigger: { type: Type.STRING },
                                    implication: { type: Type.STRING }
                                },
                                required: ['trigger', 'implication']
                            }
                        }
                    },
                    required: ['interests', 'motivations', 'onlineBehavior', 'dataSignals', 'buyingTriggers']
                },
                engineeringWedge: engineeringWedgeSchema,
                methodology: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ['commonIndustries', 'commonJobFunctions', 'commonCompanySizes', 'inferredPainPoints', 'summary', 'quantitativeModel', 'dataVisualizationSuite', 'demographics', 'psychographics', 'engineeringWedge']
        },
        lookalikeProspects: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    fullName: { type: Type.STRING },
                    jobTitle: { type: Type.STRING },
                    companyName: { type: Type.STRING },
                    rationale: { type: Type.STRING },
                    demonstrationOfPower: { type: Type.STRING },
                    linkedinSearchQuery: { type: Type.STRING },
                    googleDorkQuery: { type: Type.STRING }
                },
                required: ['fullName', 'jobTitle', 'companyName', 'rationale', 'demonstrationOfPower', 'linkedinSearchQuery', 'googleDorkQuery']
            }
        }
    },
    required: ['sharedProfile', 'lookalikeProspects']
};

// --- Discovery ---
export const b2bDiscoverySchema = {
    type: Type.ARRAY,
    items: {
        type: Type.OBJECT,
        properties: {
            audienceName: { type: Type.STRING },
            summary: { type: Type.STRING },
            quantitativeModel: quantitativeModelSchema,
            dataVisualizationSuite: dataVisualizationSuiteForQuantSchema,
            demographics: {
                type: Type.OBJECT,
                properties: {
                    ageRange: { type: Type.STRING },
                    incomeLevel: { type: Type.STRING },
                    commonLocations: { type: Type.ARRAY, items: { type: Type.STRING } }
                },
                required: ['ageRange', 'incomeLevel', 'commonLocations']
            },
            psychographics: {
                type: Type.OBJECT,
                properties: {
                    interests: { type: Type.ARRAY, items: { type: Type.STRING } },
                    motivations: {
                        type: Type.ARRAY,
                        items: {
                            type: Type.OBJECT,
                            properties: {
                                driver: { type: Type.STRING },
                                description: { type: Type.STRING },
                                purchasingImplication: { type: Type.STRING }
                            },
                            required: ['driver', 'description', 'purchasingImplication']
                        }
                    },
                    onlineBehavior: { type: Type.ARRAY, items: { type: Type.STRING } },
                    dataSignals: { type: Type.ARRAY, items: { type: Type.STRING } },
                    buyingTriggers: {
                        type: Type.ARRAY,
                        items: {
                            type: Type.OBJECT,
                            properties: {
                                trigger: { type: Type.STRING },
                                implication: { type: Type.STRING }
                            },
                            required: ['trigger', 'implication']
                        }
                    }
                },
                required: ['interests', 'motivations', 'onlineBehavior', 'dataSignals', 'buyingTriggers']
            },
            engineeringWedge: engineeringWedgeSchema,
            methodology: { type: Type.ARRAY, items: { type: Type.STRING } },
            marketSizeEstimate: { type: Type.STRING },
            urgencyLevel: { type: Type.STRING }
        },
        required: ['audienceName', 'summary', 'quantitativeModel', 'dataVisualizationSuite', 'demographics', 'psychographics', 'engineeringWedge']
    }
};

export const b2cDiscoverySchema = {
    type: Type.ARRAY,
    items: {
        type: Type.OBJECT,
        properties: {
            audienceName: { type: Type.STRING },
            summary: { type: Type.STRING },
            quantitativeModel: quantitativeModelSchema,
            dataVisualizationSuite: dataVisualizationSuiteForQuantSchema,
            demographics: {
                type: Type.OBJECT,
                properties: {
                    ageRange: { type: Type.STRING },
                    incomeLevel: { type: Type.STRING },
                    commonLocations: { type: Type.ARRAY, items: { type: Type.STRING } }
                },
                required: ['ageRange', 'incomeLevel', 'commonLocations']
            },
            psychographics: {
                type: Type.OBJECT,
                properties: {
                    definingInterests: { type: Type.ARRAY, items: { type: Type.STRING } },
                    passionsAndHobbies: { type: Type.ARRAY, items: { type: Type.STRING } },
                    mediaConsumptionHabits: { type: Type.ARRAY, items: { type: Type.STRING } },
                    influencersTheyTrust: { type: Type.ARRAY, items: { type: Type.STRING } },
                    b2cBuyingTriggers: {
                        type: Type.ARRAY,
                        items: {
                            type: Type.OBJECT,
                            properties: {
                                trigger: { type: Type.STRING },
                                implication: { type: Type.STRING }
                            },
                            required: ['trigger', 'implication']
                        }
                    }
                },
                required: ['definingInterests', 'passionsAndHobbies', 'mediaConsumptionHabits', 'influencersTheyTrust', 'b2cBuyingTriggers']
            },
            engineeringWedge: engineeringWedgeSchema,
            methodology: { type: Type.ARRAY, items: { type: Type.STRING } },
            marketSizeEstimate: { type: Type.STRING },
            urgencyLevel: { type: Type.STRING }
        },
        required: ['audienceName', 'summary', 'quantitativeModel', 'dataVisualizationSuite', 'demographics', 'psychographics', 'engineeringWedge']
    }
};

// --- Monetization ---
export const monetizationStrategySchema = {
    type: Type.OBJECT,
    properties: {
        coreOpportunity: { type: Type.STRING },
        productIdeas: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    ideaName: { type: Type.STRING },
                    description: { type: Type.STRING },
                    profitPotential: { type: Type.STRING },
                    financialNarrative: { type: Type.STRING },
                    aiLeveragePoint: { type: Type.STRING },
                    pricingModel: {
                        type: Type.OBJECT,
                        properties: {
                            tiers: { type: Type.ARRAY, items: pricingTierSchema },
                            additionalCharges: { type: Type.STRING }
                        },
                        required: ['tiers']
                    },
                    monetizationPathways: { type: Type.ARRAY, items: { type: Type.STRING } }
                },
                required: ['ideaName', 'description', 'profitPotential', 'financialNarrative', 'aiLeveragePoint', 'pricingModel', 'monetizationPathways']
            }
        },
        go_to_market_strategy: { type: Type.ARRAY, items: { type: Type.STRING } },
        leadSourceProtocol: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    sourcePlatform: { type: Type.STRING },
                    filteringCriteria: { type: Type.ARRAY, items: { type: Type.STRING } },
                    rationale: { type: Type.STRING }
                },
                required: ['sourcePlatform', 'filteringCriteria', 'rationale']
            }
        }
    },
    required: ['coreOpportunity', 'productIdeas', 'go_to_market_strategy', 'leadSourceProtocol']
};

// --- Playbooks ---
export const clientAcquisitionEngineSchema = {
    type: Type.OBJECT,
    properties: {
        tractionChannelAnalysis: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    channel: { type: Type.STRING },
                    rationale: { type: Type.STRING }
                },
                required: ['channel', 'rationale']
            }
        },
        dream100Protocol: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    targetDescription: { type: Type.STRING },
                    rationale: { type: Type.STRING }
                },
                required: ['targetDescription', 'rationale']
            }
        },
        strategicPartnershipProtocol: {
            type: Type.OBJECT,
            properties: {
                idealPartnerProfile: { type: Type.STRING },
                irresistibleOffer: { type: Type.STRING },
                outreachAngle: { type: Type.STRING }
            },
            required: ['idealPartnerProfile', 'irresistibleOffer', 'outreachAngle']
        },
        aiAgentExecutionProtocol: {
            type: Type.OBJECT,
            properties: {
                protocol: { type: Type.STRING },
                rationale: { type: Type.STRING }
            },
            required: ['protocol', 'rationale']
        }
    },
    required: ['tractionChannelAnalysis', 'dream100Protocol', 'strategicPartnershipProtocol', 'aiAgentExecutionProtocol']
};

export const b2bPlaybookSchema = {
    type: Type.OBJECT,
    properties: {
        positioningStatement: { type: Type.STRING },
        brandingPersona: { type: Type.STRING },
        idealClientProfile: { type: Type.ARRAY, items: { type: Type.STRING } },
        irresistibleOffer: {
            type: Type.OBJECT,
            properties: {
                offerName: { type: Type.STRING },
                pricePoint: { type: Type.STRING },
                components: { type: Type.ARRAY, items: { type: Type.STRING } },
                salesPitchAsset: salesPitchAssetSchema
            },
            required: ['offerName', 'pricePoint', 'components', 'salesPitchAsset']
        },
        marketingFunnel: { type: Type.ARRAY, items: { type: Type.STRING } },
        engineeringWedge: engineeringWedgeSchema,
        preeminenceProtocol: preeminenceProtocolSchema,
        searchAndAcquisitionProtocol: {
            type: Type.OBJECT,
            properties: {
                alphaSignal: { type: Type.STRING },
                leveragePoint: { type: Type.STRING },
                protocolSteps: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ['alphaSignal', 'leveragePoint', 'protocolSteps']
        },
        clientAcquisitionEngine: clientAcquisitionEngineSchema,
        finalWisdom: { type: Type.STRING }
    },
    required: ['positioningStatement', 'brandingPersona', 'idealClientProfile', 'irresistibleOffer', 'marketingFunnel', 'engineeringWedge', 'preeminenceProtocol', 'searchAndAcquisitionProtocol', 'clientAcquisitionEngine', 'finalWisdom']
};

export const b2cPlaybookSchema = {
    type: Type.OBJECT,
    properties: {
        positioningStatement: { type: Type.STRING },
        brandingPersona: { type: Type.STRING },
        idealClientProfile: { type: Type.ARRAY, items: { type: Type.STRING } },
        irresistibleOffer: {
            type: Type.OBJECT,
            properties: {
                offerName: { type: Type.STRING },
                pricePoint: { type: Type.STRING },
                components: { type: Type.ARRAY, items: { type: Type.STRING } },
                salesPitchAsset: salesPitchAssetSchema
            },
            required: ['offerName', 'pricePoint', 'components', 'salesPitchAsset']
        },
        marketingFunnel: { type: Type.ARRAY, items: { type: Type.STRING } },
        engineeringWedge: engineeringWedgeSchema,
        preeminenceProtocol: preeminenceProtocolSchema,
        asymmetricWedgeStrategy: {
            type: Type.OBJECT,
            properties: {
                targetMicroTribe: { type: Type.STRING },
                asymmetricWedge: {
                    type: Type.OBJECT,
                    properties: {
                        wedgeType: { type: Type.STRING },
                        idea: { type: Type.STRING },
                        rationale: { type: Type.STRING }
                    },
                    required: ['wedgeType', 'idea', 'rationale']
                },
                infiltrationPlan: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ['targetMicroTribe', 'asymmetricWedge', 'infiltrationPlan']
        },
        finalWisdom: { type: Type.STRING }
    },
    required: ['positioningStatement', 'brandingPersona', 'idealClientProfile', 'irresistibleOffer', 'marketingFunnel', 'engineeringWedge', 'preeminenceProtocol', 'asymmetricWedgeStrategy', 'finalWisdom']
};

// --- Opportunity Brief ---
export const opportunityBriefSchema = {
    type: Type.OBJECT,
    properties: {
        gauntletVerdict: {
            type: Type.OBJECT,
            properties: {
                passes: { type: Type.BOOLEAN },
                summary: { type: Type.STRING },
                checklist: {
                    type: Type.OBJECT,
                    properties: {
                        isAspirin: { type: Type.BOOLEAN },
                        isStarvingCrowd: { type: Type.BOOLEAN },
                        isBigEnough: { type: Type.BOOLEAN },
                        isReachable: { type: Type.BOOLEAN },
                        isUrgent: { type: Type.BOOLEAN },
                        canSellHighPrice: { type: Type.BOOLEAN },
                        hasBackEnd: { type: Type.BOOLEAN },
                        isTollbooth: { type: Type.BOOLEAN },
                        isUnique: { type: Type.BOOLEAN },
                        isGrowing: { type: Type.BOOLEAN },
                    },
                    required: ['isAspirin', 'isStarvingCrowd', 'isBigEnough', 'isReachable', 'isUrgent', 'canSellHighPrice', 'hasBackEnd', 'isTollbooth', 'isUnique', 'isGrowing']
                }
            },
            required: ['passes', 'summary', 'checklist']
        },
        starvingCrowd: {
            type: Type.OBJECT,
            properties: {
                name: { type: Type.STRING },
                description: { type: Type.STRING }
            },
            required: ['name', 'description']
        },
        aspirinProblem: {
            type: Type.OBJECT,
            properties: {
                problem: { type: Type.STRING },
                implications: { type: Type.STRING }
            },
            required: ['problem', 'implications']
        },
        aiPoweredSolution: {
            type: Type.OBJECT,
            properties: {
                solutionName: { type: Type.STRING },
                description: { type: Type.STRING },
                irresistibleOffer: { type: Type.STRING },
                resultsInAdvanceMechanism: {
                    type: Type.OBJECT,
                    properties: {
                        name: { type: Type.STRING },
                        description: { type: Type.STRING }
                    },
                    required: ['name', 'description']
                },
                aiAutomationProtocol: {
                    type: Type.OBJECT,
                    properties: {
                        protocol: { type: Type.STRING },
                        rationale: { type: Type.STRING }
                    },
                    required: ['protocol', 'rationale']
                },
                salesPitchAsset: salesPitchAssetSchema
            },
            required: ['solutionName', 'description', 'irresistibleOffer', 'resultsInAdvanceMechanism', 'aiAutomationProtocol', 'salesPitchAsset']
        },
        fastestPathToCash: {
            type: Type.OBJECT,
            properties: {
                channel: { type: Type.STRING },
                rationale: { type: Type.STRING }
            },
            required: ['channel', 'rationale']
        },
        asymmetricJVProtocol: {
            type: Type.OBJECT,
            properties: {
                idealPartnerProfile: { type: Type.STRING },
                valueProposition: { type: Type.STRING },
                outreachAngle: { type: Type.STRING }
            },
            required: ['idealPartnerProfile', 'valueProposition', 'outreachAngle']
        },
        businessInABoxAngle: {
            type: Type.OBJECT,
            properties: {
                opportunityName: { type: Type.STRING },
                targetBuyer: { type: Type.STRING },
                salesPitch: { type: Type.STRING }
            },
            required: ['opportunityName', 'targetBuyer', 'salesPitch']
        },
        mentalModelApplicable: {
            type: Type.OBJECT,
            properties: {
                model: { type: Type.STRING },
                rationale: { type: Type.STRING }
            },
            required: ['model', 'rationale']
        },
        quantitativeModel: quantitativeModelSchema,
        dataVisualizationSuite: dataVisualizationSuiteForQuantSchema,
        urgencyTriggers: { type: Type.ARRAY, items: { type: Type.STRING } },
        marketMindAnalysis: marketMindSchema,
        methodology: { type: Type.ARRAY, items: { type: Type.STRING } }
    },
    required: ['gauntletVerdict', 'starvingCrowd', 'aspirinProblem', 'aiPoweredSolution', 'fastestPathToCash', 'asymmetricJVProtocol', 'businessInABoxAngle', 'mentalModelApplicable', 'quantitativeModel', 'dataVisualizationSuite', 'marketMindAnalysis']
};

// --- Scored Prospects ---
export const scoredProspectsSchema = {
    type: Type.ARRAY,
    items: {
        type: Type.OBJECT,
        properties: {
            prospectInfo: { type: Type.STRING },
            fitScore: { type: Type.NUMBER },
            rationale: { type: Type.STRING }
        },
        required: ['prospectInfo', 'fitScore', 'rationale']
    }
};

// --- Miscellaneous Reports ---
export const alphaSignalReportSchema = {
    type: Type.OBJECT,
    properties: {
        executiveSummary: { type: Type.STRING },
        revenuePlays: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    playName: { type: Type.STRING },
                    probabilityOfSuccess: {
                        type: Type.OBJECT,
                        properties: {
                            score: { type: Type.NUMBER },
                            rationale: { type: Type.STRING }
                        },
                        required: ['score', 'rationale']
                    },
                    potentialRevenue: { type: Type.STRING },
                    requiredAssets: { type: Type.ARRAY, items: { type: Type.STRING } },
                    psychologicalEdge: {
                        type: Type.OBJECT,
                        properties: {
                            principle: { type: Type.STRING },
                            application: { type: Type.STRING }
                        },
                        required: ['principle', 'application']
                    },
                    executionSteps: { type: Type.ARRAY, items: { type: Type.STRING } },
                    aiAgentProtocol: {
                        type: Type.OBJECT,
                        properties: {
                            protocol: { type: Type.STRING },
                            rationale: { type: Type.STRING }
                        },
                        required: ['protocol', 'rationale']
                    }
                },
                required: ['playName', 'probabilityOfSuccess', 'potentialRevenue', 'requiredAssets', 'psychologicalEdge', 'executionSteps', 'aiAgentProtocol']
            }
        },
        methodology: { type: Type.ARRAY, items: { type: Type.STRING } }
    },
    required: ['executiveSummary', 'revenuePlays', 'methodology']
};

export const chimericAgentReportSchema = {
    type: Type.OBJECT,
    properties: {
        subjectSynthesis: { type: Type.STRING },
        highStakesSolutions: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    solutionName: { type: Type.STRING },
                    problemDomain: { type: Type.STRING },
                    aiLeveragePoint: { type: Type.STRING },
                    monetizationModel: { type: Type.STRING },
                    firstTouchProtocol: {
                        type: Type.OBJECT,
                        properties: {
                            wedge: { type: Type.STRING },
                            rationale: { type: Type.STRING }
                        },
                        required: ['wedge', 'rationale']
                    }
                },
                required: ['solutionName', 'problemDomain', 'aiLeveragePoint', 'monetizationModel', 'firstTouchProtocol']
            }
        },
        methodology: { type: Type.ARRAY, items: { type: Type.STRING } }
    },
    required: ['subjectSynthesis', 'highStakesSolutions', 'methodology']
};

export const loneWolfReportSchema = {
    type: Type.OBJECT,
    properties: {
        executiveSummary: { type: Type.STRING },
        loneWolfPlays: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    playName: { type: Type.STRING },
                    incomePotential: { type: Type.STRING },
                    timeToFirstCash: { type: Type.STRING },
                    requiredAssets: { type: Type.ARRAY, items: { type: Type.STRING } },
                    gatekeeperBypassTactic: {
                        type: Type.OBJECT,
                        properties: {
                            tactic: { type: Type.STRING },
                            rationale: { type: Type.STRING }
                        },
                        required: ['tactic', 'rationale']
                    },
                    executionSteps: { type: Type.ARRAY, items: { type: Type.STRING } },
                    aiAgentProtocol: {
                        type: Type.OBJECT,
                        properties: {
                            protocol: { type: Type.STRING },
                            rationale: { type: Type.STRING }
                        },
                        required: ['protocol', 'rationale']
                    }
                },
                required: ['playName', 'incomePotential', 'timeToFirstCash', 'requiredAssets', 'gatekeeperBypassTactic', 'executionSteps', 'aiAgentProtocol']
            }
        },
        methodology: { type: Type.ARRAY, items: { type: Type.STRING } }
    },
    required: ['executiveSummary', 'loneWolfPlays', 'methodology']
};

export const gatekeeperBypassReportSchema = {
    type: Type.OBJECT,
    properties: {
        targetAudienceDeconstruction: {
            type: Type.OBJECT,
            properties: {
                profile: { type: Type.STRING },
                wateringHoles: { type: Type.ARRAY, items: { type: Type.STRING } },
                painPointsAndDesires: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ['profile', 'wateringHoles', 'painPointsAndDesires']
        },
        honeypotStrategy: {
            type: Type.OBJECT,
            properties: {
                concept: { type: Type.STRING },
                honeypotIdeas: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            name: { type: Type.STRING },
                            description: { type: Type.STRING }
                        },
                        required: ['name', 'description']
                    }
                },
                distributionPlan: { type: Type.STRING }
            },
            required: ['concept', 'honeypotIdeas', 'distributionPlan']
        },
        profitSplitJVProtocol: {
            type: Type.OBJECT,
            properties: {
                idealPartnerProfile: { type: Type.STRING },
                irresistibleOffer: { type: Type.STRING },
                outreachScript: { type: Type.STRING }
            },
            required: ['idealPartnerProfile', 'irresistibleOffer', 'outreachScript']
        },
        productizationRoadmap: { type: Type.ARRAY, items: { type: Type.STRING } },
        methodology: { type: Type.ARRAY, items: { type: Type.STRING } }
    },
    required: ['targetAudienceDeconstruction', 'honeypotStrategy', 'profitSplitJVProtocol', 'productizationRoadmap', 'methodology']
};

export const cashflowProtocolReportSchema = {
    type: Type.OBJECT,
    properties: {
        mindsetCalibration: {
            type: Type.OBJECT,
            properties: {
                corePrinciple: { type: Type.STRING },
                affirmation: { type: Type.STRING }
            },
            required: ['corePrinciple', 'affirmation']
        },
        highTicketOffer: {
            type: Type.OBJECT,
            properties: {
                offerName: { type: Type.STRING },
                pricePoint: { type: Type.STRING },
                coreComponents: { type: Type.ARRAY, items: { type: Type.STRING } },
                irresistibleBonuses: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            name: { type: Type.STRING },
                            value: { type: Type.STRING }
                        },
                        required: ['name', 'value']
                    }
                }
            },
            required: ['offerName', 'pricePoint', 'coreComponents', 'irresistibleBonuses']
        },
        prospectingDirective: {
            type: Type.OBJECT,
            properties: {
                idealClientProfile: { type: Type.STRING },
                killListQuery: { type: Type.STRING }
            },
            required: ['idealClientProfile', 'killListQuery']
        },
        closingScript: {
            type: Type.OBJECT,
            properties: {
                opening: { type: Type.STRING },
                painFindingQuestions: { type: Type.ARRAY, items: { type: Type.STRING } },
                solutionPresentation: { type: Type.STRING },
                close: { type: Type.STRING }
            },
            required: ['opening', 'painFindingQuestions', 'solutionPresentation', 'close']
        },
        battlePlan48Hours: {
            type: Type.OBJECT,
            properties: {
                hours0_6: { type: Type.STRING },
                hours7_24: { type: Type.STRING },
                hours25_48: { type: Type.STRING }
            },
            required: ['hours0_6', 'hours7_24', 'hours25_48']
        },
        aiAgentProtocol: {
            type: Type.OBJECT,
            properties: {
                protocol: { type: Type.STRING },
                rationale: { type: Type.STRING }
            },
            required: ['protocol', 'rationale']
        }
    },
    required: ['mindsetCalibration', 'highTicketOffer', 'prospectingDirective', 'closingScript', 'battlePlan48Hours', 'aiAgentProtocol']
};

export const imageFoundrySchema = {
    type: Type.OBJECT,
    properties: {
        images: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
        }
    },
    required: ['images']
};

export const salesCopilotSchema = {
    type: Type.OBJECT,
    properties: {
        suggestedResponse: { type: Type.STRING },
        psychologicalTactic: { type: Type.STRING }
    },
    required: ['suggestedResponse', 'psychologicalTactic']
};

export const sovereignEngineReportSchema = {
    type: Type.OBJECT,
    properties: {
        workflowSummary: { type: Type.STRING },
        executionLog: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    step: { type: Type.NUMBER },
                    action: { type: Type.STRING },
                    status: { type: Type.STRING }
                },
                required: ['step', 'action', 'status']
            }
        },
        finalOutput: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    assetName: { type: Type.STRING },
                    content: { type: Type.STRING }
                },
                required: ['assetName', 'content']
            }
        }
    },
    required: ['workflowSummary', 'executionLog', 'finalOutput']
};

export const arsenalProtocolSchema = {
    type: Type.OBJECT,
    properties: {
        title: { type: Type.STRING },
        description: { type: Type.STRING },
        tooling: {
            type: Type.OBJECT,
            properties: {
                bestInClass: {
                    type: Type.OBJECT,
                    properties: { name: { type: Type.STRING }, rationale: { type: Type.STRING } },
                    required: ['name', 'rationale'],
                },
                costEffectiveAlternative: {
                    type: Type.OBJECT,
                    properties: { name: { type: Type.STRING }, rationale: { type: Type.STRING } },
                    required: ['name', 'rationale'],
                },
                freeOrOpenSource: {
                    type: Type.OBJECT,
                    properties: { name: { type: Type.STRING }, rationale: { type: Type.STRING } },
                    required: ['name', 'rationale'],
                },
            },
            required: ['bestInClass', 'costEffectiveAlternative', 'freeOrOpenSource'],
        },
        serverlessFunctionCode: { type: Type.STRING },
        requiredEnvVars: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    key: { type: Type.STRING },
                    description: { type: Type.STRING },
                },
                required: ['key', 'description'],
            },
        },
        agentApiCallProtocol: { type: Type.STRING },
    },
    required: ['title', 'description', 'tooling', 'serverlessFunctionCode', 'requiredEnvVars', 'agentApiCallProtocol'],
};

export const archimedesProtocolReportSchema = {
    type: Type.OBJECT,
    properties: {
        theMandate: {
            type: Type.OBJECT,
            properties: {
                title: { type: Type.STRING },
                corePrinciple: { type: Type.STRING },
                affirmation: { type: Type.STRING },
            },
            required: ['title', 'corePrinciple', 'affirmation'],
        },
        theSovereignFoundry: {
            type: Type.OBJECT,
            properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                workflow: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
            required: ['title', 'description', 'workflow'],
        },
        theAgentCSuite: {
            type: Type.OBJECT,
            properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                aiAgentProtocol: {
                    type: Type.OBJECT,
                    properties: {
                        protocol: { type: Type.STRING },
                        rationale: { type: Type.STRING },
                    },
                    required: ['protocol', 'rationale'],
                },
            },
            required: ['title', 'description', 'aiAgentProtocol'],
        },
        theOperatorsCockpit: {
            type: Type.OBJECT,
            properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                yourRole: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
            required: ['title', 'description', 'yourRole'],
        },
        theSovereignArsenal: {
            type: Type.OBJECT,
            properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                communicationsProtocol: arsenalProtocolSchema,
                visionProtocol: arsenalProtocolSchema,
                dataAcquisitionProtocol: arsenalProtocolSchema,
                voiceIntelligenceProtocol: arsenalProtocolSchema,
                unconventionalToolsAndApis: {
                    type: Type.OBJECT,
                    properties: {
                        title: { type: Type.STRING },
                        description: { type: Type.STRING },
                        tools: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    name: { type: Type.STRING },
                                    useCase: { type: Type.STRING },
                                    agentInteractionProtocol: { type: Type.STRING },
                                },
                                required: ['name', 'useCase', 'agentInteractionProtocol'],
                            },
                        },
                    },
                    required: ['title', 'description', 'tools'],
                },
            },
            required: ['title', 'description', 'communicationsProtocol', 'visionProtocol', 'dataAcquisitionProtocol', 'voiceIntelligenceProtocol', 'unconventionalToolsAndApis'],
        }
    },
    required: ['theMandate', 'theSovereignFoundry', 'theAgentCSuite', 'theOperatorsCockpit', 'theSovereignArsenal'],
};

export const firstStrikeReportSchema = {
    type: Type.ARRAY,
    items: {
        type: Type.OBJECT,
        properties: {
            archetypeDescription: { type: Type.STRING },
            godTierDorkQueries: { type: Type.ARRAY, items: { type: Type.STRING } },
            firstContactAngle: { type: Type.STRING }
        },
        required: ['archetypeDescription', 'godTierDorkQueries', 'firstContactAngle']
    }
};

export const aiVideoFoundrySchema = {
    type: Type.OBJECT,
    properties: {
        title: { type: Type.STRING },
        directorsCut: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    scene: { type: Type.NUMBER },
                    script: { type: Type.STRING },
                    visualPrompts: {
                        type: Type.ARRAY,
                        items: {
                            type: Type.OBJECT,
                            properties: {
                                type: { type: Type.STRING },
                                prompt: { type: Type.STRING }
                            },
                            required: ['type', 'prompt']
                        }
                    },
                    voiceoverScript: { type: Type.STRING },
                    musicCue: { type: Type.STRING },
                    overlayText: { type: Type.STRING }
                },
                required: ['scene', 'script', 'visualPrompts', 'voiceoverScript', 'musicCue', 'overlayText']
            }
        },
        technicalImplementation: {
            type: Type.OBJECT,
            properties: {
                techStack: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            name: { type: Type.STRING },
                            rationale: { type: Type.STRING }
                        },
                        required: ['name', 'rationale']
                    }
                },
                architecture: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ['techStack', 'architecture']
        },
        saasMonetizationModel: {
            type: Type.OBJECT,
            properties: {
                pricingTiers: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            name: { type: Type.STRING },
                            price: { type: Type.STRING },
                            description: { type: Type.STRING }
                        },
                        required: ['name', 'price', 'description']
                    }
                },
                go_to_market_strategy: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ['pricingTiers', 'go_to_market_strategy']
        }
    },
    required: ['title', 'directorsCut', 'technicalImplementation', 'saasMonetizationModel']
};

/**
 * FIX: Added missing dependency schemas and reordered declarations to ensure variables are defined before usage.
 * Moved aiPoweredSEOProtocolSchema, unfairAdvantageSalesProtocolSchema, proprietaryAiSymbiosisSchema,
 * valuationMultiplierSchema, and phygitalSynergyProtocolSchema before dominanceBlueprintSchema.
 */

export const aiPoweredSEOProtocolSchema = {
    type: Type.OBJECT,
    properties: {
        keywordClusterAnalysis: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    clusterName: { type: Type.STRING },
                    keywords: { type: Type.ARRAY, items: { type: Type.STRING } },
                    searchIntent: { type: Type.STRING }
                },
                required: ['clusterName', 'keywords', 'searchIntent']
            }
        },
        contentVelocityPlan: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    contentType: { type: Type.STRING },
                    title: { type: Type.STRING },
                    angle: { type: Type.STRING }
                },
                required: ['contentType', 'title', 'angle']
            }
        },
        programmaticSEOAngle: {
            type: Type.OBJECT,
            properties: {
                angleName: { type: Type.STRING },
                description: { type: Type.STRING }
            },
            required: ['angleName', 'description']
        },
        highAuthorityBacklinkStrategy: {
            type: Type.OBJECT,
            properties: {
                target: { type: Type.STRING },
                outreachAngle: { type: Type.STRING }
            },
            required: ['target', 'outreachAngle']
        }
    },
    required: ['keywordClusterAnalysis', 'contentVelocityPlan', 'programmaticSEOAngle', 'highAuthorityBacklinkStrategy']
};

export const unfairAdvantageSalesProtocolSchema = {
    type: Type.OBJECT,
    properties: {
        agoraAngle: {
            type: Type.OBJECT,
            properties: {
                marketSophisticationLevel: { type: Type.STRING },
                headlineAndHook: { type: Type.STRING },
                coreBodyCopyAngle: { type: Type.STRING }
            },
            required: ['marketSophisticationLevel', 'headlineAndHook', 'coreBodyCopyAngle']
        },
        belfortStraightLine: {
            type: Type.OBJECT,
            properties: {
                openingScript: { type: Type.STRING },
                intelligenceGatheringQuestions: { type: Type.ARRAY, items: { type: Type.STRING } },
                transitionToPresentation: { type: Type.STRING }
            },
            required: ['openingScript', 'intelligenceGatheringQuestions', 'transitionToPresentation']
        },
        fladlienOfferStack: {
            type: Type.OBJECT,
            properties: {
                coreOffer: { type: Type.STRING },
                premiumBonuses: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            name: { type: Type.STRING },
                            value: { type: Type.STRING }
                        },
                        required: ['name', 'value']
                    }
                },
                riskReversal: { type: Type.STRING },
                urgencyDriver: { type: Type.STRING }
            },
            required: ['coreOffer', 'premiumBonuses', 'riskReversal', 'urgencyDriver']
        },
        bleedingNeckQualification: {
            type: Type.OBJECT,
            properties: {
                filterQuestions: { type: Type.ARRAY, items: { type: Type.STRING } },
                rationale: { type: Type.STRING }
            },
            required: ['filterQuestions', 'rationale']
        }
    },
    required: ['agoraAngle', 'belfortStraightLine', 'fladlienOfferStack', 'bleedingNeckQualification']
};

export const proprietaryAiSymbiosisSchema = {
    type: Type.OBJECT,
    properties: {
        title: { type: Type.STRING },
        aiAdvancementCore: {
            type: Type.OBJECT,
            properties: {
                description: { type: Type.STRING },
                teamComposition: { type: Type.ARRAY, items: { type: Type.STRING } },
                mission: { type: Type.STRING }
            },
            required: ['description', 'teamComposition', 'mission']
        },
        weaponizedMethodologies: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    vertical: { type: Type.STRING },
                    toolName: { type: Type.STRING },
                    description: { type: Type.STRING },
                    impact: { type: Type.STRING }
                },
                required: ['vertical', 'toolName', 'description', 'impact']
            }
        },
        talentAcademyTransformation: {
            type: Type.OBJECT,
            properties: {
                description: { type: Type.STRING },
                aiTutorsAndSimulators: {
                    type: Type.OBJECT,
                    properties: {
                        name: { type: Type.STRING },
                        description: { type: Type.STRING }
                    },
                    required: ['name', 'description']
                },
                aiPoweredVetting: { type: Type.STRING },
                impact: { type: Type.STRING }
            },
            required: ['description', 'aiTutorsAndSimulators', 'aiPoweredVetting', 'impact']
        },
        aiOnlyProducts: {
            type: Type.OBJECT,
            properties: {
                dataMoatStrategy: { type: Type.STRING },
                exampleProduct: {
                    type: Type.OBJECT,
                    properties: {
                        name: { type: Type.STRING },
                        description: { type: Type.STRING },
                        impact: { type: Type.STRING }
                    },
                    required: ['name', 'description', 'impact']
                }
            },
            required: ['dataMoatStrategy', 'exampleProduct']
        }
    },
    required: ['title', 'aiAdvancementCore', 'weaponizedMethodologies', 'talentAcademyTransformation', 'aiOnlyProducts']
};

export const valuationMultiplierSchema = {
    type: Type.OBJECT,
    properties: {
        title: { type: Type.STRING },
        multipleExpansionEvent: { type: Type.STRING },
        valuationImpactAnalysis: {
            type: Type.OBJECT,
            properties: {
                baseMultiple: { type: Type.STRING },
                premiumMultiples: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            name: { type: Type.STRING },
                            value: { type: Type.STRING },
                            rationale: { type: Type.STRING }
                        },
                        required: ['name', 'value', 'rationale']
                    }
                },
                finalMultipleRange: { type: Type.STRING },
                exampleValuation: { type: Type.STRING }
            },
            required: ['baseMultiple', 'premiumMultiples', 'finalMultipleRange', 'exampleValuation']
        }
    },
    required: ['title', 'multipleExpansionEvent', 'valuationImpactAnalysis']
};

export const phygitalSynergyProtocolSchema = {
    type: Type.OBJECT,
    properties: {
        fieldOperatorToolkit: { type: Type.ARRAY, items: { type: Type.STRING } },
        dataFlywheelEffect: { type: Type.STRING }
    },
    required: ['fieldOperatorToolkit', 'dataFlywheelEffect']
};

export const dominanceBlueprintSchema = {
    type: Type.OBJECT,
    properties: {
        executiveSummary: { type: Type.STRING },
        conceptualImagePrompt: { type: Type.STRING },
        marketForecast: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    trend: { type: Type.STRING },
                    rationale: { type: Type.STRING }
                },
                required: ['trend', 'rationale']
            }
        },
        asymmetricDominationStrategy: {
            type: Type.OBJECT,
            properties: {
                coreStrategy: { type: Type.STRING },
                rationale: { type: Type.STRING },
                cleverTactics: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            tacticName: { type: Type.STRING },
                            description: { type: Type.STRING }
                        },
                        required: ['tacticName', 'description']
                    }
                }
            },
            required: ['coreStrategy', 'rationale', 'cleverTactics']
        },
        first100CustomersProtocol: { type: Type.ARRAY, items: { type: Type.STRING } },
        moatBuildingSequence: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    phase: { type: Type.STRING },
                    description: { type: Type.STRING }
                },
                required: ['phase', 'description']
            }
        },
        aiAutomationProtocol: {
            type: Type.OBJECT,
            properties: {
                protocol: { type: Type.STRING },
                rationale: { type: Type.STRING }
            },
            required: ['protocol', 'rationale']
        },
        asymmetricJVProtocol: {
            type: Type.OBJECT,
            properties: {
                idealPartnerProfile: { type: Type.STRING },
                valueProposition: { type: Type.STRING },
                outreachAngle: { type: Type.STRING }
            },
            required: ['idealPartnerProfile', 'valueProposition', 'outreachAngle']
        },
        consultingAngle: {
            type: Type.OBJECT,
            properties: {
                positioningStatement: { type: Type.STRING },
                prospectPositioning: { type: Type.STRING },
                outreachAngle: { type: Type.STRING },
                pricingRecommendation: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            tier: { type: Type.STRING },
                            price: { type: Type.STRING },
                            description: { type: Type.STRING }
                        },
                        required: ['tier', 'price', 'description']
                    }
                },
                salesPitchAsset: salesPitchAssetSchema
            },
            required: ['positioningStatement', 'prospectPositioning', 'outreachAngle', 'pricingRecommendation', 'salesPitchAsset']
        },
        unfairAdvantageSalesProtocol: unfairAdvantageSalesProtocolSchema,
        clientAcquisitionEngine: clientAcquisitionEngineSchema,
        aiPoweredSEOProtocol: aiPoweredSEOProtocolSchema,
        proprietaryAiSymbiosis: proprietaryAiSymbiosisSchema,
        valuationMultiplier: valuationMultiplierSchema,
        methodology: { type: Type.ARRAY, items: { type: Type.STRING } }
    },
    required: ['executiveSummary', 'conceptualImagePrompt', 'marketForecast', 'asymmetricDominationStrategy', 'first100CustomersProtocol', 'moatBuildingSequence', 'aiAutomationProtocol', 'asymmetricJVProtocol', 'consultingAngle', 'unfairAdvantageSalesProtocol', 'clientAcquisitionEngine', 'aiPoweredSEOProtocol', 'proprietaryAiSymbiosis', 'valuationMultiplier', 'methodology']
};

/**
 * FIX: Added missing schemas realEstateAlphaReportSchema, edgarAnomalyReportSchema, 
 * alphaAcquisitionSchema, and landingPageBlueprintSchema to satisfy geminiService expectations.
 */

export const outreachScriptsSchema = {
    type: Type.OBJECT,
    properties: {
        sms: { type: Type.STRING },
        rvm: { type: Type.STRING },
        directMail: { type: Type.STRING }
    },
    required: ['sms', 'rvm', 'directMail']
};

export const realEstateAlphaReportSchema = {
    type: Type.OBJECT,
    properties: {
        esotericAlpha: {
            type: Type.OBJECT,
            properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                strategies: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            name: { type: Type.STRING },
                            source: { type: Type.STRING },
                            strategy: { type: Type.STRING },
                            outreachScripts: outreachScriptsSchema
                        },
                        required: ['name', 'source', 'strategy', 'outreachScripts']
                    }
                }
            },
            required: ['title', 'description', 'strategies']
        },
        uploadedDataAnalysis: {
            type: Type.OBJECT,
            properties: {
                summary: { type: Type.STRING },
                insights: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ['summary', 'insights']
        },
        quantitativeModel: quantitativeModelSchema,
        dataVisualizationSuite: {
            type: Type.OBJECT,
            properties: {
                marketOpportunityChart: {
                    type: Type.OBJECT,
                    properties: {
                        title: { type: Type.STRING },
                        data: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    county: { type: Type.STRING },
                                    leverageScore: { type: Type.NUMBER },
                                    medianPrice: { type: Type.NUMBER },
                                    foreclosureRate: { type: Type.NUMBER },
                                },
                                required: ['county', 'leverageScore', 'medianPrice', 'foreclosureRate']
                            }
                        }
                    },
                    required: ['title', 'data']
                },
                dealEconomicsChart: {
                    type: Type.OBJECT,
                    properties: {
                        title: { type: Type.STRING },
                        labels: { type: Type.ARRAY, items: { type: Type.STRING } },
                        datasets: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    label: { type: Type.STRING },
                                    data: { type: Type.ARRAY, items: { type: Type.NUMBER } },
                                },
                                required: ['label', 'data'],
                            }
                        },
                    },
                    required: ['title', 'labels', 'datasets'],
                },
                samplePropertyDossier: {
                    type: Type.OBJECT,
                    properties: {
                        address: { type: Type.STRING },
                        imageUrl: { type: Type.STRING },
                        imageGenerationPrompt: { type: Type.STRING },
                        stats: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    label: { type: Type.STRING },
                                    value: { type: Type.STRING },
                                },
                                required: ['label', 'value'],
                            }
                        },
                        investmentThesis: { type: Type.STRING },
                        riskFactors: { type: Type.ARRAY, items: { type: Type.STRING } },
                    },
                    required: ['address', 'imageUrl', 'imageGenerationPrompt', 'stats', 'investmentThesis', 'riskFactors'],
                },
            },
            required: ['marketOpportunityChart', 'dealEconomicsChart', 'samplePropertyDossier'],
        },
        invincibleCompanyFramework: {
            type: Type.OBJECT,
            properties: {
                exploitPortfolio: {
                    type: Type.OBJECT,
                    properties: {
                        title: { type: Type.STRING },
                        summary: { type: Type.STRING },
                    },
                    required: ['title', 'summary'],
                },
                explorePortfolio: {
                    type: Type.OBJECT,
                    properties: {
                        title: { type: Type.STRING },
                        summary: { type: Type.STRING },
                        opportunities: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    name: { type: Type.STRING },
                                    description: { type: Type.STRING },
                                },
                                required: ['name', 'description'],
                            }
                        },
                    },
                    required: ['title', 'summary', 'opportunities'],
                },
            },
            required: ['exploitPortfolio', 'explorePortfolio'],
        },
        dealFlowEngine: {
            type: Type.OBJECT,
            properties: {
                harvester: {
                    type: Type.OBJECT,
                    properties: {
                        stageSummary: { type: Type.STRING },
                        tasks: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    taskName: { type: Type.STRING },
                                    description: { type: Type.STRING }
                                },
                                required: ['taskName', 'description']
                            }
                        },
                        output: { type: Type.STRING }
                    },
                    required: ['stageSummary', 'tasks', 'output']
                },
                validator: {
                    type: Type.OBJECT,
                    properties: {
                        stageSummary: { type: Type.STRING },
                        tasks: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    taskName: { type: Type.STRING },
                                    description: { type: Type.STRING }
                                },
                                required: ['taskName', 'description']
                            }
                        },
                        leverageScoringAlgorithm: {
                            type: Type.OBJECT,
                            properties: {
                                description: { type: Type.STRING },
                                formula: { type: Type.STRING },
                                factors: {
                                    type: Type.ARRAY,
                                    items: {
                                        type: Type.OBJECT,
                                        properties: {
                                            factor: { type: Type.STRING },
                                            weight: { type: Type.STRING },
                                            rationale: { type: Type.STRING }
                                        },
                                        required: ['factor', 'weight', 'rationale']
                                    }
                                }
                            },
                            required: ['description', 'formula', 'factors']
                        },
                        output: { type: Type.STRING }
                    },
                    required: ['stageSummary', 'tasks', 'leverageScoringAlgorithm', 'output']
                },
                dossier: {
                    type: Type.OBJECT,
                    properties: {
                        stageSummary: { type: Type.STRING },
                        tasks: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    taskName: { type: Type.STRING },
                                    description: { type: Type.STRING }
                                },
                                required: ['taskName', 'description']
                            }
                        },
                        output: { type: Type.STRING }
                    },
                    required: ['stageSummary', 'tasks', 'output']
                }
            },
            required: ['harvester', 'validator', 'dossier']
        },
        investorPlaybook: {
            type: Type.OBJECT,
            properties: {
                title: { type: Type.STRING },
                steps: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            stepName: { type: Type.STRING },
                            description: { type: Type.STRING }
                        },
                        required: ['stepName', 'description']
                    }
                }
            },
            required: ['title', 'steps']
        },
        proprietaryAiSymbiosis: proprietaryAiSymbiosisSchema,
        valuationMultiplier: valuationMultiplierSchema,
        aiAgentProtocol: {
            type: Type.OBJECT,
            properties: {
                protocol: { type: Type.STRING },
                rationale: { type: Type.STRING }
            },
            required: ['protocol', 'rationale']
        }
    },
    required: ['esotericAlpha', 'quantitativeModel', 'dataVisualizationSuite', 'invincibleCompanyFramework', 'dealFlowEngine', 'investorPlaybook', 'proprietaryAiSymbiosis', 'valuationMultiplier', 'aiAgentProtocol']
};

export const edgarAnomalyReportSchema = {
    type: Type.OBJECT,
    properties: {
        companyName: { type: Type.STRING },
        summary: { type: Type.STRING },
        keyFindings: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    finding: { type: Type.STRING },
                    severity: { type: Type.STRING, description: "'High', 'Medium', or 'Low'" },
                    details: { type: Type.STRING }
                },
                required: ['finding', 'severity', 'details']
            }
        },
        redFlags: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    flag: { type: Type.STRING },
                    details: { type: Type.STRING }
                },
                required: ['flag', 'details']
            }
        },
        sourceFilings: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    title: { type: Type.STRING },
                    uri: { type: Type.STRING }
                },
                required: ['title', 'uri']
            }
        },
        methodology: { type: Type.ARRAY, items: { type: Type.STRING } }
    },
    required: ['companyName', 'summary', 'keyFindings', 'redFlags', 'sourceFilings', 'methodology']
};

export const alphaAcquisitionSchema = {
    type: Type.OBJECT,
    properties: {
        channelPartnershipProtocol: {
            type: Type.OBJECT,
            properties: {
                idealPartnerProfile: { type: Type.STRING },
                aiPoweredSearchQueries: { type: Type.ARRAY, items: { type: Type.STRING } },
                irresistiblePartnershipOffer: { type: Type.STRING }
            },
            required: ['idealPartnerProfile', 'aiPoweredSearchQueries', 'irresistiblePartnershipOffer']
        },
        buyingTriggerProtocol: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    triggerEvent: { type: Type.STRING },
                    signalIntelligence: { type: Type.STRING },
                    strategicApproach: { type: Type.STRING }
                },
                required: ['triggerEvent', 'signalIntelligence', 'strategicApproach']
            }
        }
    },
    required: ['channelPartnershipProtocol', 'buyingTriggerProtocol']
};

export const landingPageSectionSchema = {
    type: Type.OBJECT,
    properties: {
        sectionType: { type: Type.STRING, description: "'hero' | 'problem' | 'solution' | 'features' | 'socialProof' | 'callToAction' | 'faq'" },
        headline: { type: Type.STRING },
        subheadline: { type: Type.STRING },
        body: { type: Type.STRING },
        ctaButtonText: { type: Type.STRING },
    },
    required: ['sectionType', 'headline', 'body']
};

export const landingPageBlueprintSchema = {
    type: Type.OBJECT,
    properties: {
        pageTitle: { type: Type.STRING },
        sections: {
            type: Type.ARRAY,
            items: landingPageSectionSchema
        }
    },
    required: ['pageTitle', 'sections']
};

export const aiVentureBlueprintSchema = {
    type: Type.OBJECT,
    properties: {
        validatedOpportunity: {
            type: Type.OBJECT,
            properties: {
                starvingCrowd: { type: Type.STRING },
                aspirinProblem: { type: Type.STRING },
                coreValueProposition: { type: Type.STRING }
            },
            required: ['starvingCrowd', 'aspirinProblem', 'coreValueProposition']
        },
        resultsInAdvanceTool: {
            type: Type.OBJECT,
            properties: {
                toolName: { type: Type.STRING },
                description: { type: Type.STRING },
                dataAssetFilename: { type: Type.STRING },
                dataAsset: { type: Type.STRING }
            },
            required: ['toolName', 'description', 'dataAssetFilename', 'dataAsset']
        },
        dataFeasibilityAnalysis: {
            type: Type.OBJECT,
            properties: {
                feasibilityScore: { type: Type.STRING },
                rationale: { type: Type.STRING },
                potentialSources: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            name: { type: Type.STRING },
                            type: { type: Type.STRING },
                            notes: { type: Type.STRING }
                        },
                        required: ['name', 'type', 'notes']
                    }
                },
                recommendation: { type: Type.STRING }
            },
            required: ['feasibilityScore', 'rationale', 'potentialSources', 'recommendation']
        },
        leadCaptureMechanism: {
            type: Type.OBJECT,
            properties: {
                strategy: { type: Type.STRING },
                implementation: { type: Type.STRING }
            },
            required: ['strategy', 'implementation']
        },
        aiSalesAgent: {
            type: Type.OBJECT,
            properties: {
                persona: { type: Type.STRING },
                triggerLogic: { type: Type.STRING },
                openingScript: { type: Type.STRING },
                knowledgeBasePrompt: { type: Type.STRING }
            },
            required: ['persona', 'triggerLogic', 'openingScript', 'knowledgeBasePrompt']
        },
        backendInstructions: {
            type: Type.OBJECT,
            properties: {
                language: { type: Type.STRING },
                filePath: { type: Type.STRING },
                code: { type: Type.STRING },
                deploymentSteps: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ['language', 'filePath', 'code', 'deploymentSteps']
        },
        monetizationModel: {
            type: Type.OBJECT,
            properties: {
                fullSolutionName: { type: Type.STRING },
                description: { type: Type.STRING }
            },
            required: ['fullSolutionName', 'description']
        },
        ultimatePrompt: { type: Type.STRING },
        methodology: { type: Type.ARRAY, items: { type: Type.STRING } }
    },
    required: ['validatedOpportunity', 'resultsInAdvanceTool', 'dataFeasibilityAnalysis', 'leadCaptureMechanism', 'aiSalesAgent', 'backendInstructions', 'monetizationModel', 'ultimatePrompt', 'methodology']
};

export const b2cDeconSchema = {
    type: Type.OBJECT,
    properties: {
        influentialBrands: { type: Type.ARRAY, items: { type: Type.STRING } },
        competitorBrands: { type: Type.ARRAY, items: { type: Type.STRING } },
        definingInterests: { type: Type.ARRAY, items: { type: Type.STRING } },
        customerPersonas: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    name: { type: Type.STRING },
                    description: { type: Type.STRING }
                },
                required: ['name', 'description']
            }
        },
        b2cBuyingTriggers: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    trigger: { type: Type.STRING },
                    implication: { type: Type.STRING }
                },
                required: ['trigger', 'implication']
            }
        },
        marketMindAnalysis: marketMindSchema,
        methodology: { type: Type.ARRAY, items: { type: Type.STRING } }
    },
    required: ['influentialBrands', 'competitorBrands', 'definingInterests', 'customerPersonas', 'b2cBuyingTriggers', 'marketMindAnalysis', 'methodology']
};

export const competitiveDisplacementSchema = {
    type: Type.OBJECT,
    properties: {
        trafficAnalysis: {
            type: Type.OBJECT,
            properties: {
                marketPosition: { type: Type.STRING },
                supportingSignals: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ['marketPosition', 'supportingSignals']
        },
        aiPoweredWedge: {
            type: Type.OBJECT,
            properties: {
                blindSpot: { type: Type.STRING },
                wedgeIdea: { type: Type.STRING },
                wedgeDescription: { type: Type.STRING }
            },
            required: ['blindSpot', 'wedgeIdea', 'wedgeDescription']
        },
        outreachCopy: {
            type: Type.OBJECT,
            properties: {
                subjectLine: { type: Type.STRING },
                body: { type: Type.STRING },
                rvmScript: { type: Type.STRING },
                textMessage: { type: Type.STRING }
            },
            required: ['subjectLine', 'body', 'rvmScript', 'textMessage']
        },
        quantitativeModel: quantitativeModelSchema,
        dataVisualizationSuite: dataVisualizationSuiteForQuantSchema,
        marketMindAnalysis: marketMindSchema,
        methodology: { type: Type.ARRAY, items: { type: Type.STRING } }
    },
    required: ['trafficAnalysis', 'aiPoweredWedge', 'outreachCopy', 'quantitativeModel', 'dataVisualizationSuite', 'marketMindAnalysis', 'methodology']
};

export const videoStrategySchema = {
    type: Type.OBJECT,
    properties: {
        script: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    scene: { type: Type.NUMBER },
                    visual: { type: Type.STRING },
                    voiceover: { type: Type.STRING }
                },
                required: ['scene', 'visual', 'voiceover']
            }
        },
        videoGenerationPrompt: { type: Type.STRING },
        distributionStrategy: { type: Type.STRING }
    },
    required: ['script', 'videoGenerationPrompt', 'distributionStrategy']
};

export const sovereignWorkforceSchema = {
    type: Type.ARRAY,
    items: {
        type: Type.OBJECT,
        properties: {
            id: { type: Type.STRING },
            agentType: { type: Type.STRING },
            overallBrief: { type: Type.STRING },
            status: { type: Type.STRING },
            tasks: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        id: { type: Type.STRING },
                        brief: { type: Type.STRING },
                        status: { type: Type.STRING }
                    },
                    required: ['id', 'brief', 'status']
                }
            }
        },
        required: ['id', 'agentType', 'overallBrief', 'status', 'tasks']
    }
};

export const marketMapSchema = {
    type: Type.OBJECT,
    properties: {
        executiveSummary: { type: Type.STRING },
        keyPlayers: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    name: { type: Type.STRING },
                    marketPosition: { type: Type.STRING },
                    summary: { type: Type.STRING }
                },
                required: ['name', 'marketPosition', 'summary']
            }
        },
        audienceSegments: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    name: { type: Type.STRING },
                    description: { type: Type.STRING },
                    sizeEstimate: { type: Type.STRING }
                },
                required: ['name', 'description', 'sizeEstimate']
            }
        },
        whitespaceOpportunities: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    opportunityName: { type: Type.STRING },
                    description: { type: Type.STRING },
                    strategicAngle: { type: Type.STRING }
                },
                required: ['opportunityName', 'description', 'strategicAngle']
            }
        },
        methodology: { type: Type.ARRAY, items: { type: Type.STRING } }
    },
    required: ['executiveSummary', 'keyPlayers', 'audienceSegments', 'whitespaceOpportunities', 'methodology']
};

export const validatedProspectsSchema = {
    type: Type.ARRAY,
    items: {
        type: Type.OBJECT,
        properties: {
            fullName: { type: Type.STRING },
            validationStatus: { type: Type.STRING },
            validationRationale: { type: Type.STRING }
        },
        required: ['fullName', 'validationStatus', 'validationRationale']
    }
};

export const aiCodeSchema = {
    type: Type.OBJECT,
    properties: {
        generatedCode: { type: Type.STRING }
    },
    required: ['generatedCode']
};

export const phyGitalVideoStrategySchema = {
    type: Type.OBJECT,
    properties: {
        videoTitle: { type: Type.STRING },
        targetAudience: { type: Type.STRING },
        coreMessage: { type: Type.STRING },
        script: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    scene: { type: Type.NUMBER },
                    visual: { type: Type.STRING },
                    voiceover: { type: Type.STRING },
                    duration: { type: Type.STRING }
                },
                required: ['scene', 'visual', 'voiceover', 'duration']
            }
        },
        aiVideoPrompt: { type: Type.STRING },
        distributionPlan: { type: Type.STRING }
    },
    required: ['videoTitle', 'targetAudience', 'coreMessage', 'script', 'aiVideoPrompt', 'distributionPlan']
};
