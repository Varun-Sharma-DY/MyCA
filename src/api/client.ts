import { 
  Business, 
  ComplianceItem, 
  DocumentRecord, 
  CalendarDeadline, 
  RecentActivityItem, 
  NotificationItem, 
  User, 
  LoginCredentials, 
  RegisterCredentials,
  FilingSubmissionPayload,
  MyCAQueryMessage,
  OnboardingDraft
} from '../types';
import { SAMPLE_BUSINESSES, INITIAL_USER, DEMO_USERS } from './mockData/sampleBusinesses';
import { SAMPLE_COMPLIANCES } from './mockData/sampleCompliances';
import { SAMPLE_DOCUMENTS } from './mockData/sampleDocuments';
import { SAMPLE_CALENDAR_DEADLINES } from './mockData/sampleCalendar';
import { SAMPLE_RECENT_ACTIVITIES, SAMPLE_NOTIFICATIONS } from './mockData/sampleActivities';
import { VERIFIED_MYCA_KNOWLEDGE_BASE } from './mockData/sampleKnowledge';

export interface ApiResponse<T> {
  data: T;
  status: number;
  message?: string;
  timestamp: string;
}

export class ApiError extends Error {
  statusCode: number;
  fieldErrors?: Record<string, string>;

  constructor(message: string, statusCode: number = 400, fieldErrors?: Record<string, string>) {
    super(message);
    this.name = 'ApiError';
    this.statusCode = statusCode;
    this.fieldErrors = fieldErrors;
  }
}

// Storage keys for persisting session mutations in the client sandbox
const STORAGE_PREFIX = 'myca_v1_';

function getStored<T>(key: string, defaultValue: T): T {
  try {
    const raw = localStorage.getItem(STORAGE_PREFIX + key);
    return raw ? JSON.parse(raw) : defaultValue;
  } catch {
    return defaultValue;
  }
}

function setStored<T>(key: string, value: T): void {
  try {
    localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

/**
 * Session persistence handling with explicit Remember Me support
 * If Remember Me is true: persisted in localStorage across browser sessions.
 * If Remember Me is false: persisted in sessionStorage (cleared when browser session ends).
 */
function getSessionUser(): User | null {
  try {
    // Check sessionStorage first
    const sessionVal = sessionStorage.getItem(STORAGE_PREFIX + 'current_user');
    if (sessionVal) {
      return JSON.parse(sessionVal);
    }
    // Check localStorage (only if remember_me was true)
    const rememberMe = localStorage.getItem(STORAGE_PREFIX + 'remember_me');
    if (rememberMe === 'true') {
      const localVal = localStorage.getItem(STORAGE_PREFIX + 'current_user');
      if (localVal) {
        return JSON.parse(localVal);
      }
    }
    return null;
  } catch {
    return null;
  }
}

function setSessionUser(user: User | null, rememberMe: boolean = false): void {
  try {
    if (!user) {
      sessionStorage.removeItem(STORAGE_PREFIX + 'current_user');
      sessionStorage.removeItem(STORAGE_PREFIX + 'auth_token');
      localStorage.removeItem(STORAGE_PREFIX + 'current_user');
      localStorage.removeItem(STORAGE_PREFIX + 'auth_token');
      localStorage.removeItem(STORAGE_PREFIX + 'remember_me');
      return;
    }

    if (rememberMe) {
      localStorage.setItem(STORAGE_PREFIX + 'current_user', JSON.stringify(user));
      localStorage.setItem(STORAGE_PREFIX + 'auth_token', 'mock_jwt_token_' + Date.now());
      localStorage.setItem(STORAGE_PREFIX + 'remember_me', 'true');
      sessionStorage.removeItem(STORAGE_PREFIX + 'current_user');
      sessionStorage.removeItem(STORAGE_PREFIX + 'auth_token');
    } else {
      sessionStorage.setItem(STORAGE_PREFIX + 'current_user', JSON.stringify(user));
      sessionStorage.setItem(STORAGE_PREFIX + 'auth_token', 'mock_jwt_token_' + Date.now());
      localStorage.removeItem(STORAGE_PREFIX + 'current_user');
      localStorage.removeItem(STORAGE_PREFIX + 'auth_token');
      localStorage.removeItem(STORAGE_PREFIX + 'remember_me');
    }
  } catch {
    // Ignore storage quota errors
  }
}

function updateStoredUser(updated: User): void {
  const isRemembered = localStorage.getItem(STORAGE_PREFIX + 'remember_me') === 'true';
  setSessionUser(updated, isRemembered);

  // Also update registered users catalog
  const users = loadUsers();
  const idx = users.findIndex(u => u.id === updated.id);
  if (idx >= 0) {
    users[idx] = updated;
  } else {
    users.push(updated);
  }
  setStored('users', users);
}

/** Stored users plus any built-in demo accounts added since the list was first saved. */
function loadUsers(): User[] {
  const stored = getStored<User[]>('users', DEMO_USERS);
  const missing = DEMO_USERS.filter(d => !stored.some(u => u.id === d.id));
  return missing.length ? [...stored, ...missing] : stored;
}

// Simulated network delay helper
const delay = (ms: number = 180) => new Promise(res => setTimeout(res, ms));

/**
 * Standardized API Client Abstraction Layer
 * Communicates with backend endpoints. Currently backed by a production-grade
 * simulated repository with persistent storage, designed to be swapped for Axios/Fetch
 * without changing a single line of UI or service code.
 */
export const apiClient = {
  // -------------------------------------------------------------
  // AUTHENTICATION ENDPOINTS (/auth)
  // -------------------------------------------------------------
  auth: {
    async login(credentials: LoginCredentials): Promise<ApiResponse<{ user: User; token: string }>> {
      await delay(250);

      if (!credentials.email || !credentials.email.includes('@')) {
        throw new ApiError('Please enter a valid email address.', 422, {
          email: 'Invalid email format'
        });
      }

      if (!credentials.password || credentials.password.trim().length === 0) {
        throw new ApiError('Password is required.', 422, {
          password: 'Password is required'
        });
      }

      // Check against registered users
      const users = loadUsers();
      let matchedUser = users.find(u => u.email.toLowerCase() === credentials.email.toLowerCase());

      if (!matchedUser) {
        // Create an authenticated user instance for demo flexibility
        matchedUser = {
          id: 'usr_' + Math.random().toString(36).substring(2, 9),
          email: credentials.email,
          fullName: credentials.email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
          emailVerified: true,
          mfaEnabled: false,
          createdAt: new Date().toISOString(),
          currentBusinessId: 'biz_sharma_eng_01',
          businessRoles: [{ businessId: 'biz_sharma_eng_01', role: 'OWNER' }],
          onboardingCompleted: true,
          termsAccepted: true,
          termsVersion: '2025.1',
          privacyVersion: '2025.1',
          consentTimestamp: new Date().toISOString()
        };
        users.push(matchedUser);
        setStored('users', users);
      }

      const remember = credentials.rememberMe === true;
      setSessionUser(matchedUser, remember);

      return {
        data: {
          user: matchedUser,
          token: 'mock_jwt_token_' + Date.now()
        },
        status: 200,
        message: 'Authentication successful',
        timestamp: new Date().toISOString()
      };
    },

    async register(credentials: RegisterCredentials): Promise<ApiResponse<{ user: User; token: string }>> {
      await delay(300);

      if (!credentials.fullName || credentials.fullName.trim().length < 2) {
        throw new ApiError('Full name is required.', 422, { fullName: 'Full name is required' });
      }

      if (!credentials.email || !credentials.email.includes('@')) {
        throw new ApiError('Please enter a valid email address.', 422, { email: 'Invalid email format' });
      }

      if (!credentials.password || credentials.password.length < 8) {
        throw new ApiError('Password must be at least 8 characters.', 422, { password: 'Min 8 characters required' });
      }

      const users = loadUsers();
      const existing = users.find(u => u.email.toLowerCase() === credentials.email.toLowerCase());
      if (existing) {
        throw new ApiError('An account with this email already exists. Please log in.', 409, {
          email: 'Email already registered'
        });
      }

      // Create new user: initially terms are NOT accepted and onboarding is NOT completed
      const newUser: User = {
        id: 'usr_' + Math.random().toString(36).substring(2, 9),
        email: credentials.email.toLowerCase(),
        fullName: credentials.fullName.trim(),
        phone: credentials.phone,
        emailVerified: false,
        mfaEnabled: false,
        createdAt: new Date().toISOString(),
        currentBusinessId: '',
        businessRoles: [],
        termsAccepted: false,
        onboardingCompleted: false
      };

      users.push(newUser);
      setStored('users', users);
      setSessionUser(newUser, false);

      return {
        data: {
          user: newUser,
          token: 'mock_jwt_token_' + Date.now()
        },
        status: 201,
        message: 'Account created. Please review Terms of Use & Privacy Policy.',
        timestamp: new Date().toISOString()
      };
    },

    async acceptTerms(termsVersion: string = '2025.1', privacyVersion: string = '2025.1'): Promise<ApiResponse<{ user: User }>> {
      await delay(150);
      const user = getSessionUser();
      if (!user) {
        throw new ApiError('Authentication required to record legal consent.', 401);
      }

      user.termsAccepted = true;
      user.termsVersion = termsVersion;
      user.privacyVersion = privacyVersion;
      user.consentTimestamp = new Date().toISOString();

      updateStoredUser(user);

      return {
        data: { user },
        status: 200,
        message: 'Legal terms and privacy policy accepted.',
        timestamp: new Date().toISOString()
      };
    },

    async updateAccount(updates: { fullName?: string; phone?: string }): Promise<ApiResponse<{ user: User }>> {
      await delay(150);
      const user = getSessionUser();
      if (!user) {
        throw new ApiError('Authentication required.', 401);
      }
      if (updates.fullName !== undefined && updates.fullName.trim().length < 2) {
        throw new ApiError('Name must be at least 2 characters.', 422, { fullName: 'Name is required' });
      }
      const updated: User = {
        ...user,
        fullName: updates.fullName !== undefined ? updates.fullName.trim() : user.fullName,
        phone: updates.phone !== undefined ? updates.phone.trim() || undefined : user.phone
      };
      updateStoredUser(updated);
      return { data: { user: updated }, status: 200, message: 'Account updated.', timestamp: new Date().toISOString() };
    },

    async getCurrentUser(): Promise<ApiResponse<User | null>> {
      await delay(100);
      const user = getSessionUser();
      return {
        data: user,
        status: 200,
        timestamp: new Date().toISOString()
      };
    },

    async forgotPassword(email: string): Promise<ApiResponse<{ message: string }>> {
      await delay(300);
      if (!email || !email.includes('@')) {
        throw new ApiError('Please enter a valid email address.', 422);
      }
      return {
        data: { message: `Password reset instructions sent to ${email}. Please check your inbox.` },
        status: 200,
        timestamp: new Date().toISOString()
      };
    },

    async verifyEmail(code: string): Promise<ApiResponse<{ verified: boolean }>> {
      await delay(200);
      const user = getSessionUser();
      if (user) {
        user.emailVerified = true;
        updateStoredUser(user);
      }
      return {
        data: { verified: true },
        status: 200,
        message: 'Email successfully verified',
        timestamp: new Date().toISOString()
      };
    },

    async logout(): Promise<ApiResponse<{ success: boolean }>> {
      await delay(80);
      setSessionUser(null);
      return {
        data: { success: true },
        status: 200,
        timestamp: new Date().toISOString()
      };
    }
  },

  // -------------------------------------------------------------
  // BUSINESS ENDPOINTS (/business, /business/profile)
  // -------------------------------------------------------------
  business: {
    async getBusinesses(): Promise<ApiResponse<Business[]>> {
      await delay(180);
      const list = getStored<Business[]>('businesses', SAMPLE_BUSINESSES);
      return {
        data: list,
        status: 200,
        timestamp: new Date().toISOString()
      };
    },

    async getBusinessById(businessId: string): Promise<ApiResponse<Business>> {
      await delay(150);
      const list = getStored<Business[]>('businesses', SAMPLE_BUSINESSES);
      const found = list.find(b => b.id === businessId);
      if (!found) {
        throw new ApiError('Business entity not found', 404);
      }
      return {
        data: found,
        status: 200,
        timestamp: new Date().toISOString()
      };
    },

    async createBusiness(businessData: Omit<Business, 'id' | 'createdAt' | 'updatedAt' | 'complianceHealthScore' | 'profileCompletionPercentage'>): Promise<ApiResponse<Business>> {
      await delay(400);
      const list = getStored<Business[]>('businesses', SAMPLE_BUSINESSES);
      const newId = 'biz_' + Math.random().toString(36).substring(2, 9);
      
      const newBusiness: Business = {
        ...businessData,
        id: newId,
        complianceHealthScore: 80,
        profileCompletionPercentage: 85,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      list.unshift(newBusiness);
      setStored('businesses', list);

      // Link to current user
      const user = getStored<User | null>('current_user', INITIAL_USER);
      if (user) {
        user.currentBusinessId = newId;
        user.businessRoles.push({ businessId: newId, role: 'OWNER' });
        setStored('current_user', user);
      }

      return {
        data: newBusiness,
        status: 201,
        message: 'Business registered successfully',
        timestamp: new Date().toISOString()
      };
    },

    async updateBusinessProfile(businessId: string, updates: Partial<Business>): Promise<ApiResponse<Business>> {
      await delay(250);
      const list = getStored<Business[]>('businesses', SAMPLE_BUSINESSES);
      const index = list.findIndex(b => b.id === businessId);
      if (index === -1) {
        throw new ApiError('Business not found', 404);
      }

      list[index] = {
        ...list[index],
        ...updates,
        updatedAt: new Date().toISOString()
      };

      setStored('businesses', list);
      return {
        data: list[index],
        status: 200,
        message: 'Profile updated successfully',
        timestamp: new Date().toISOString()
      };
    }
  },

  // -------------------------------------------------------------
  // COMPLIANCES ENDPOINTS (/compliances, /compliances/:id)
  // -------------------------------------------------------------
  compliances: {
    async getCompliances(businessId: string): Promise<ApiResponse<ComplianceItem[]>> {
      await delay(200);
      const allCompliances = getStored<ComplianceItem[]>('compliances', SAMPLE_COMPLIANCES);
      const filtered = allCompliances.filter(c => c.businessId === businessId);
      return {
        data: filtered.length > 0 ? filtered : allCompliances,
        status: 200,
        timestamp: new Date().toISOString()
      };
    },

    async getComplianceById(businessId: string, complianceId: string): Promise<ApiResponse<ComplianceItem>> {
      await delay(150);
      const allCompliances = getStored<ComplianceItem[]>('compliances', SAMPLE_COMPLIANCES);
      const found = allCompliances.find(c => c.id === complianceId);
      if (!found) {
        throw new ApiError('Compliance procedure not found', 404);
      }
      return {
        data: found,
        status: 200,
        timestamp: new Date().toISOString()
      };
    },

    async submitFiling(payload: FilingSubmissionPayload): Promise<ApiResponse<ComplianceItem>> {
      await delay(450);
      const allCompliances = getStored<ComplianceItem[]>('compliances', SAMPLE_COMPLIANCES);
      const index = allCompliances.findIndex(c => c.id === payload.complianceId);
      if (index === -1) {
        throw new ApiError('Compliance procedure not found', 404);
      }

      const user = getStored<User | null>('current_user', INITIAL_USER);
      allCompliances[index] = {
        ...allCompliances[index],
        status: 'COMPLETED',
        filedAt: payload.filingDate || new Date().toISOString(),
        acknowledgementNumber: payload.acknowledgementNumber,
        challanNumber: payload.challanNumber,
        filedBy: user?.fullName || 'Authorized Signatory',
        verifiedByCa: false
      };

      setStored('compliances', allCompliances);

      // Create an activity entry
      const activities = getStored<RecentActivityItem[]>('activities', SAMPLE_RECENT_ACTIVITIES);
      activities.unshift({
        id: 'act_' + Date.now(),
        businessId: allCompliances[index].businessId,
        type: 'FILING',
        title: `Recorded completion: ${allCompliances[index].name}`,
        description: `You recorded this as completed (reference ${payload.acknowledgementNumber}). MyCA did not submit it.`,
        timestamp: new Date().toISOString(),
        userFullName: user?.fullName || 'User',
        acknowledgementNumber: payload.acknowledgementNumber,
        complianceCode: allCompliances[index].code
      });
      setStored('activities', activities);

      return {
        data: allCompliances[index],
        status: 200,
        message: 'Completion recorded in your compliance register (submitted by you, not by MyCA).',
        timestamp: new Date().toISOString()
      };
    }
  },

  // -------------------------------------------------------------
  // CALENDAR ENDPOINTS (/calendar)
  // -------------------------------------------------------------
  calendar: {
    async getDeadlines(businessId: string): Promise<ApiResponse<CalendarDeadline[]>> {
      await delay(180);
      const deadlines = getStored<CalendarDeadline[]>('calendar_deadlines', SAMPLE_CALENDAR_DEADLINES);
      return {
        data: deadlines,
        status: 200,
        timestamp: new Date().toISOString()
      };
    }
  },

  // -------------------------------------------------------------
  // DOCUMENTS ENDPOINTS (/documents)
  // -------------------------------------------------------------
  documents: {
    async getDocuments(businessId: string): Promise<ApiResponse<DocumentRecord[]>> {
      await delay(200);
      const docs = getStored<DocumentRecord[]>('documents', SAMPLE_DOCUMENTS);
      const filtered = docs.filter(d => d.businessId === businessId);
      return {
        data: filtered.length > 0 ? filtered : docs,
        status: 200,
        timestamp: new Date().toISOString()
      };
    },

    async uploadDocument(businessId: string, metadata: {
      name: string;
      type: DocumentRecord['type'];
      category: DocumentRecord['category'];
      associatedComplianceId?: string;
      associatedComplianceName?: string;
      tags: string[];
      fileSizeFormatted: string;
    }): Promise<ApiResponse<DocumentRecord>> {
      await delay(500);
      const docs = getStored<DocumentRecord[]>('documents', SAMPLE_DOCUMENTS);
      const user = getStored<User | null>('current_user', INITIAL_USER);

      const newDoc: DocumentRecord = {
        id: 'doc_' + Math.random().toString(36).substring(2, 9),
        businessId,
        name: metadata.name,
        type: metadata.type,
        category: metadata.category,
        fileSizeFormatted: metadata.fileSizeFormatted,
        mimeType: 'application/pdf',
        uploadDate: new Date().toISOString().split('T')[0],
        associatedComplianceId: metadata.associatedComplianceId,
        associatedComplianceName: metadata.associatedComplianceName,
        status: 'PENDING_VERIFICATION',
        storageRefKey: `s3://myca-vault/${businessId}/${metadata.category.toLowerCase()}/${Date.now()}_${metadata.name}`,
        downloadUrl: '#',
        tags: metadata.tags,
        uploadedByUserName: user?.fullName || 'User'
      };

      docs.unshift(newDoc);
      setStored('documents', docs);

      // Record activity
      const activities = getStored<RecentActivityItem[]>('activities', SAMPLE_RECENT_ACTIVITIES);
      activities.unshift({
        id: 'act_' + Date.now(),
        businessId,
        type: 'DOCUMENT_UPLOAD',
        title: `Uploaded ${metadata.name}`,
        description: `Stored to encrypted vault under ${metadata.category} category.`,
        timestamp: new Date().toISOString(),
        userFullName: user?.fullName || 'User',
        documentId: newDoc.id
      });
      setStored('activities', activities);

      return {
        data: newDoc,
        status: 201,
        message: 'Document uploaded and queued for CA verification.',
        timestamp: new Date().toISOString()
      };
    }
  },

  // -------------------------------------------------------------
  // ACTIVITY & NOTIFICATIONS ENDPOINTS (/transactions, /notifications)
  // -------------------------------------------------------------
  activity: {
    async getRecentActivity(businessId: string): Promise<ApiResponse<RecentActivityItem[]>> {
      await delay(160);
      const activities = getStored<RecentActivityItem[]>('activities', SAMPLE_RECENT_ACTIVITIES);
      return {
        data: activities,
        status: 200,
        timestamp: new Date().toISOString()
      };
    },

    async getNotifications(): Promise<ApiResponse<NotificationItem[]>> {
      await delay(120);
      const notifications = getStored<NotificationItem[]>('notifications', SAMPLE_NOTIFICATIONS);
      return {
        data: notifications,
        status: 200,
        timestamp: new Date().toISOString()
      };
    },

    async markNotificationRead(id: string): Promise<ApiResponse<{ success: boolean }>> {
      await delay(100);
      const notifications = getStored<NotificationItem[]>('notifications', SAMPLE_NOTIFICATIONS);
      const found = notifications.find(n => n.id === id);
      if (found) {
        found.read = true;
        setStored('notifications', notifications);
      }
      return {
        data: { success: true },
        status: 200,
        timestamp: new Date().toISOString()
      };
    }
  },

  // -------------------------------------------------------------
  // AI / MYCA ASSISTANT ENDPOINT (/ai)
  // -------------------------------------------------------------
  ai: {
    async queryAssistant(query: string, business: Business): Promise<ApiResponse<MyCAQueryMessage>> {
      await delay(550);
      const lower = query.toLowerCase();

      // Find matching knowledge nodes
      const matchedNode = VERIFIED_MYCA_KNOWLEDGE_BASE.find(node => 
        node.keywords.some(k => lower.includes(k)) ||
        lower.includes(node.topic.toLowerCase())
      );

      let responseText = '';
      const citedProcedures: MyCAQueryMessage['citedProcedures'] = [];
      const regulatoryReferences: string[] = [];
      let requiresProfessionalConsult = false;

      if (matchedNode) {
        regulatoryReferences.push(...matchedNode.acts);
        
        if (lower.includes('why') || lower.includes('reason') || lower.includes('applies')) {
          responseText = `Based on ${business.legalName}'s registered profile (${business.entityType.replace('_', ' ')} in ${business.operations.state}, with ${business.financialProfile.employeeCount} employees and turnover in the ${business.financialProfile.turnoverRange.replace(/_/g, ' ')} range):\n\n${matchedNode.applicabilityCriteria}\n\n${matchedNode.disclaimer}`;
        } else if (lower.includes('document') || lower.includes('need') || lower.includes('require')) {
          responseText = `According to verified statutory procedures under ${matchedNode.acts.join(', ')}:\n\n${matchedNode.summary}\n\nYou must prepare your signed registers, bank challans, and reconciliation files before filing.\n\n${matchedNode.disclaimer}`;
        } else if (lower.includes('penalty') || lower.includes('late') || lower.includes('fine')) {
          responseText = `Statutory Delay Consequences:\n\n${matchedNode.disclaimer}\n\nWe advise recording your draft information immediately to prevent compounding interest charges.`;
        } else {
          responseText = `${matchedNode.summary}\n\nApplicability Context for Your Business:\n${matchedNode.applicabilityCriteria}\n\n${matchedNode.disclaimer}`;
        }

        // Link cited procedures
        if (matchedNode.procedureIds.includes('proc_gstr1')) {
          citedProcedures.push({
            code: 'GSTR-1',
            name: 'GSTR-1 Outward Supplies Return',
            procedureId: 'proc_gstr1',
            sectionRef: 'Section 37, CGST Act 2017'
          });
        }
        if (matchedNode.procedureIds.includes('proc_tds_payment')) {
          citedProcedures.push({
            code: 'TDS-281',
            name: 'TDS Monthly Deposit (Challan ITNS 281)',
            procedureId: 'proc_tds_payment',
            sectionRef: 'Section 200, Income-tax Act 1961'
          });
        }
        if (matchedNode.procedureIds.includes('proc_epfo_ecr')) {
          citedProcedures.push({
            code: 'EPFO-ECR',
            name: 'EPFO Electronic Challan cum Return',
            procedureId: 'proc_epfo_ecr',
            sectionRef: 'Para 38, Employees Provident Funds Scheme 1952'
          });
        }
        if (matchedNode.procedureIds.includes('proc_mca_aoc4')) {
          citedProcedures.push({
            code: 'AOC-4',
            name: 'MCA Form AOC-4 Financial Statements',
            procedureId: 'proc_mca_aoc4',
            sectionRef: 'Section 137, Companies Act 2013'
          });
          requiresProfessionalAssistance();
        }
      } else {
        // General compliance response with business grounding
        responseText = `Based on ${business.legalName}'s regulatory posture, here is the verified guidance:\n\nAs a ${business.entityType.replace('_', ' ')} manufacturing enterprise operating in ${business.operations.state}, your primary recurring obligations span:\n1. Monthly GST Outward & Summary Returns (GSTR-1 by 11th, GSTR-3B by 20th)\n2. Monthly TDS Challan 281 deposits (by 7th)\n3. Payroll remittances (EPFO & ESIC by 15th, Maharashtra PTRC by month-end)\n4. Annual MCA filings (Form AOC-4 and MGT-7)\n\nFor complex tax restructuring, litigation notices, or statutory audit certifications, please consult your assigned Chartered Accountant.`;
        regulatoryReferences.push('CGST Act 2017', 'Income-tax Act 1961', 'Companies Act 2013', 'EPF & MP Act 1952');
      }

      function requiresProfessionalAssistance() {
        requiresProfessionalConsult = true;
      }

      const message: MyCAQueryMessage = {
        id: 'msg_' + Date.now(),
        sender: 'ASSISTANT',
        text: responseText,
        timestamp: new Date().toISOString(),
        citedProcedures: citedProcedures.length > 0 ? citedProcedures : undefined,
        regulatoryReferences,
        requiresProfessionalConsult
      };

      return {
        data: message,
        status: 200,
        timestamp: new Date().toISOString()
      };
    }
  },

  // -------------------------------------------------------------
  // ONBOARDING ENDPOINTS (/onboarding)
  // -------------------------------------------------------------
  onboarding: {
    async getDraft(userId: string): Promise<ApiResponse<OnboardingDraft | null>> {
      await delay(80);
      const draft = getStored<OnboardingDraft | null>('onboarding_draft_' + userId, null);
      return {
        data: draft,
        status: 200,
        timestamp: new Date().toISOString()
      };
    },

    async saveDraft(draft: OnboardingDraft): Promise<ApiResponse<{ success: boolean }>> {
      setStored('onboarding_draft_' + draft.userId, draft);
      return {
        data: { success: true },
        status: 200,
        timestamp: new Date().toISOString()
      };
    },

    async complete(draft: OnboardingDraft): Promise<ApiResponse<{ business: Business; user: User }>> {
      await delay(350);
      const currentUser = getSessionUser();
      if (!currentUser) throw new ApiError('Authentication required to complete onboarding.', 401);

      const isSalaried = draft.entityType === 'SALARIED_INDIVIDUAL';
      const newBizId = 'biz_' + Math.random().toString(36).substring(2, 9);

      let createdBusiness: Business;

      if (isSalaried) {
        const sal = draft.salariedProfile;
        createdBusiness = {
          id: newBizId,
          legalName: sal?.fullName || currentUser.fullName || 'Salaried Taxpayer',
          tradeName: `${sal?.fullName || 'Individual'} Tax Portfolio`,
          entityType: 'SOLE_PROPRIETORSHIP',
          incorporationDate: sal?.dob || '1995-01-01',
          registrations: {
            pan: sal?.pan?.toUpperCase() || 'ABCDE1234F'
          },
          operations: {
            state: sal?.state || 'Maharashtra',
            operatingCities: [sal?.city || 'Mumbai'],
            registeredAddress: `${sal?.city || 'Mumbai'}, ${sal?.state || 'Maharashtra'}`,
            industry: 'Salaried Employment',
            natureOfBusiness: 'SERVICE',
            productsServices: [sal?.employerName ? `Employment at ${sal.employerName}` : 'Salaried Professional'],
            hasExportActivity: false,
            hasImportActivity: false
          },
          financialProfile: {
            turnoverRange: 'BELOW_20L',
            approxAnnualTurnoverInr: 1800000,
            employeeCount: 1,
            monthlyPayrollInr: 0,
            financialYear: '2024-2025',
            accountingSoftware: 'EXCEL'
          },
          profileCompletionPercentage: 100,
          complianceHealthScore: 100,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          missingRecommendations: ['Link Aadhaar with PAN for e-verification of ITR'],
          members: [{
            userId: currentUser.id,
            fullName: currentUser.fullName,
            email: currentUser.email,
            userName: currentUser.fullName,
            userEmail: currentUser.email,
            role: 'OWNER',
            joinedAt: new Date().toISOString()
          }]
        };
      } else {
        const bp = draft.businessProfile;
        const ids = draft.identifiers;
        const fs = draft.financialScale;
        const ap = draft.accountingProfile;

        createdBusiness = {
          id: newBizId,
          legalName: bp?.legalName || 'Enterprise Solutions',
          tradeName: bp?.tradeName || bp?.legalName || 'Enterprise',
          entityType: (draft.entityType as any) || 'PRIVATE_LIMITED',
          incorporationDate: `${bp?.establishmentYear || '2022'}-${(bp?.establishmentMonth || '04').padStart(2, '0')}-01`,
          registrations: {
            pan: ids?.pan?.toUpperCase() || 'AABCE1234F',
            cin: ids?.cin?.toUpperCase(),
            llpin: ids?.llpin?.toUpperCase(),
            gstin: ids?.gstin?.toUpperCase(),
            tan: ids?.tan?.toUpperCase(),
            msmeUdyam: ids?.udyam?.toUpperCase(),
            epfoCode: ids?.epfo,
            esicCode: ids?.esic,
            professionalTaxNo: ids?.professionalTax
          },
          operations: {
            state: bp?.state || 'Maharashtra',
            operatingCities: [bp?.city || 'Mumbai', ...(fs?.locations?.map(l => l.city) || [])],
            registeredAddress: bp?.registeredAddress || `${bp?.city || 'Mumbai'}, ${bp?.state || 'Maharashtra'}`,
            industry: bp?.industry || 'Enterprise Technology & Services',
            natureOfBusiness: (bp?.businessType === 'MANUFACTURING' ? 'MANUFACTURING' : bp?.businessType === 'TRADING' ? 'TRADING' : 'SERVICE') as any,
            productsServices: bp?.primaryProductsServices ? [bp.primaryProductsServices] : ['Enterprise Solutions'],
            hasExportActivity: fs?.hasExports === true,
            hasImportActivity: fs?.hasImports === true
          },
          financialProfile: {
            turnoverRange: (fs?.turnoverRange as any) || '40L_TO_1_5CR',
            approxAnnualTurnoverInr: 25000000,
            employeeCount: fs?.employeeRange === '1-5' ? 4 : fs?.employeeRange === '6-20' ? 15 : fs?.employeeRange === '21-50' ? 35 : 10,
            monthlyPayrollInr: 750000,
            financialYear: '2024-2025',
            accountingSoftware: (ap?.softwareName?.includes('Tally') ? 'TALLY' : ap?.softwareName?.includes('Zoho') ? 'ZOHO_BOOKS' : 'OTHER') as any
          },
          profileCompletionPercentage: 92,
          complianceHealthScore: 88,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          missingRecommendations: ['Upload Board Resolution for authorized signatories', 'Verify bank mandate for statutory refund processing'],
          members: [{
            userId: currentUser.id,
            fullName: currentUser.fullName,
            email: currentUser.email,
            userName: currentUser.fullName,
            userEmail: currentUser.email,
            role: 'OWNER',
            joinedAt: new Date().toISOString()
          }]
        };
      }

      // Add to businesses list in storage
      const businesses = getStored<Business[]>('businesses', SAMPLE_BUSINESSES);
      businesses.unshift(createdBusiness);
      setStored('businesses', businesses);

      // Update current user
      currentUser.currentBusinessId = createdBusiness.id;
      currentUser.onboardingCompleted = true;
      if (!currentUser.businessRoles) currentUser.businessRoles = [];
      currentUser.businessRoles.push({ businessId: createdBusiness.id, role: 'OWNER' });
      updateStoredUser(currentUser);

      // Clean up draft
      try {
        localStorage.removeItem(STORAGE_PREFIX + 'onboarding_draft_' + draft.userId);
      } catch {}

      return {
        data: { business: createdBusiness, user: currentUser },
        status: 200,
        message: 'Onboarding completed successfully',
        timestamp: new Date().toISOString()
      };
    }
  }
};
