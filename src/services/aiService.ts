import { aiRepository } from '../repositories/aiRepository';
import { businessRepository } from '../repositories/businessRepository';
import { Business, MyCAQueryMessage, AICitation } from '../types';

interface AskAssistantOptions {
  businessId?: string;
  query: string;
  context?: any;
}

export interface AskAssistantResult {
  id: string;
  answer: string;
  text: string;
  citations?: AICitation[];
  missingDataPrompt?: string;
  requiresProfessionalVerification?: boolean;
  timestamp: string;
}

export const aiService = {
  async queryMyCA(query: string, business: Business): Promise<MyCAQueryMessage> {
    const res = await aiRepository.queryAssistant(query, business);
    return res.data;
  },

  async askAssistant(params: string | AskAssistantOptions, businessIdParam?: string): Promise<AskAssistantResult> {
    const query = typeof params === 'string' ? params : params.query;
    const bizId = typeof params === 'string' ? businessIdParam : params.businessId;

    const bizList = await businessRepository.getBusinesses();
    const currentBiz = (bizId ? bizList.data.find((b: Business) => b.id === bizId) : null) || bizList.data[0];
    const res = await aiRepository.queryAssistant(query, currentBiz);
    const data = res.data;

    const citations: AICitation[] = (data.citedProcedures || []).map(cp => ({
      actName: cp.sectionRef,
      section: cp.code,
      explanation: cp.name,
      officialReference: cp.sectionRef
    }));

    return {
      id: data.id,
      answer: data.text,
      text: data.text,
      citations,
      missingDataPrompt: undefined,
      requiresProfessionalVerification: data.requiresProfessionalConsult,
      timestamp: data.timestamp
    };
  },

  getPresetPrompts(): { label: string; query: string }[] {
    return [
      {
        label: 'Why GSTR-1?',
        query: 'Why do I need to file GSTR-1 every month?'
      },
      {
        label: 'TDS Late Penalties',
        query: 'What is the statutory interest or penalty for late TDS deposit?'
      },
      {
        label: 'EPFO 35 Employees',
        query: 'What are the EPF compliance rules for an establishment with 35 employees?'
      },
      {
        label: 'MCA AOC-4 Documents',
        query: 'What documents and audit reports are required for MCA Form AOC-4?'
      }
    ];
  }
};
