export interface MyCAQueryMessage {
  id: string;
  sender: 'USER' | 'ASSISTANT' | 'user' | 'assistant';
  text: string;
  timestamp: string;
  citedProcedures?: {
    code: string;
    name: string;
    procedureId: string;
    sectionRef: string;
  }[];
  regulatoryReferences?: string[];
  requiresProfessionalConsult?: boolean;
}

export interface MyCAKnowledgeNode {
  topic: string;
  keywords: string[];
  acts: string[];
  summary: string;
  applicabilityCriteria: string;
  procedureIds: string[];
  disclaimer: string;
}

export interface AICitation {
  actName: string;
  section: string;
  explanation?: string;
  officialReference?: string;
  procedureId?: string;
}

export interface AIChatMessage {
  id: string;
  sender: 'user' | 'assistant' | 'USER' | 'ASSISTANT';
  text: string;
  citations?: AICitation[];
  missingDataPrompt?: string;
  requiresProfessionalVerification?: boolean;
  timestamp: string;
}

export interface AISuggestionPrompt {
  id?: string;
  title?: string;
  label?: string;
  prompt: string;
  category?: string;
}
