import { Business, User } from '../../types';

export const INITIAL_USER: User = {
  id: 'usr_rajesh_sharma_01',
  email: 'rajesh.sharma@sharmaeng.in',
  fullName: 'Rajesh Sharma',
  phone: '+91 98201 44520',
  emailVerified: true,
  mfaEnabled: false,
  createdAt: '2025-01-10T10:00:00Z',
  currentBusinessId: 'biz_sharma_eng_01',
  businessRoles: [
    { businessId: 'biz_sharma_eng_01', role: 'OWNER' },
    { businessId: 'biz_apex_cloud_02', role: 'FINANCE_ADMIN' }
  ],
  onboardingCompleted: true,
  termsAccepted: true,
  termsVersion: '2025.1',
  privacyVersion: '2025.1',
  consentTimestamp: '2025-01-10T10:00:00Z'
};

export const INCOMPLETE_USER: User = {
  id: 'usr_incomplete_02',
  email: 'incomplete@enterprise.com',
  fullName: 'Amit Patel',
  phone: '+91 98112 33445',
  emailVerified: true,
  mfaEnabled: false,
  createdAt: '2025-03-01T10:00:00Z',
  currentBusinessId: '',
  businessRoles: [],
  onboardingCompleted: false,
  termsAccepted: true,
  termsVersion: '2025.1',
  privacyVersion: '2025.1',
  consentTimestamp: '2025-03-01T10:05:00Z'
};

export const SALARIED_DEMO_USER: User = {
  id: 'usr_priya_salaried_03',
  email: 'priya.salaried@gmail.com',
  fullName: 'Priya Nair',
  phone: '+91 99887 66554',
  emailVerified: true,
  mfaEnabled: false,
  createdAt: '2025-03-10T10:00:00Z',
  currentBusinessId: 'biz_priya_indiv_01',
  businessRoles: [
    { businessId: 'biz_priya_indiv_01', role: 'OWNER' }
  ],
  onboardingCompleted: true,
  termsAccepted: true,
  termsVersion: '2025.1',
  privacyVersion: '2025.1',
  consentTimestamp: '2025-03-10T10:02:00Z'
};

const teamMember = (id: string, email: string, fullName: string, phone: string, role: 'FINANCE_ADMIN' | 'EMPLOYEE' | 'EXTERNAL_CA'): User => ({
  id, email, fullName, phone,
  emailVerified: true,
  mfaEnabled: false,
  createdAt: '2025-02-01T10:00:00Z',
  currentBusinessId: 'biz_sharma_eng_01',
  businessRoles: [{ businessId: 'biz_sharma_eng_01', role }],
  onboardingCompleted: true,
  termsAccepted: true,
  termsVersion: '2025.1',
  privacyVersion: '2025.1',
  consentTimestamp: '2025-02-01T10:05:00Z'
});

/** Other people with access to Sharma Engineering, so role-based behaviour can be tried by signing in as each. */
export const FINANCE_DEMO_USER = teamMember('usr_kavita_menon_04', 'kavita.menon@sharmaeng.in', 'Kavita Menon', '+91 98333 21470', 'FINANCE_ADMIN');
export const EMPLOYEE_DEMO_USER = teamMember('usr_rohan_verma_05', 'rohan.verma@sharmaeng.in', 'Rohan Verma', '+91 98765 11223', 'EMPLOYEE');
export const EXTERNAL_CA_DEMO_USER = teamMember('usr_sunil_kulkarni_06', 'sunil@kulkarniassociates.in', 'CA Sunil Kulkarni', '+91 98220 55660', 'EXTERNAL_CA');

export const DEMO_USERS: User[] = [INITIAL_USER, INCOMPLETE_USER, SALARIED_DEMO_USER, FINANCE_DEMO_USER, EMPLOYEE_DEMO_USER, EXTERNAL_CA_DEMO_USER];

export const SAMPLE_BUSINESSES: Business[] = [
  {
    id: 'biz_sharma_eng_01',
    legalName: 'Sharma Engineering Private Limited',
    tradeName: 'Sharma Precision Dynamics',
    entityType: 'PRIVATE_LIMITED',
    incorporationDate: '2019-04-18',
    registrations: {
      pan: 'AAACS8921K',
      cin: 'U29253MH2019PTC324108',
      gstin: '27AAACS8921K1Z4',
      tan: 'PNEA12938B',
      epfoCode: 'MH/BAN/0048219/000',
      esicCode: '31000492810001001',
      msmeUdyam: 'UDYAM-MH-26-0038912',
      professionalTaxNo: '27489218290P'
    },
    operations: {
      state: 'Maharashtra',
      operatingCities: ['Pune', 'Nashik', 'Chakan'],
      registeredAddress: 'Gat No. 412, Chakan Industrial Area Phase II, Taluka Khed, Pune, Maharashtra 410501',
      industry: 'Automotive & Precision Components',
      natureOfBusiness: 'MANUFACTURING',
      productsServices: ['CNC Machined Gears', 'Alloy Shafts', 'Hydraulic Assemblies'],
      hasExportActivity: true,
      hasImportActivity: true
    },
    financialProfile: {
      turnoverRange: '5CR_TO_50CR',
      approxAnnualTurnoverInr: 185000000, // 18.5 Cr
      employeeCount: 35,
      monthlyPayrollInr: 1680000, // 16.8 Lakhs
      financialYear: '2024-2025',
      accountingSoftware: 'TALLY'
    },
    profileCompletionPercentage: 88,
    missingRecommendations: [
      'Add Director Identification Numbers (DIN) for MCA Annual Compliance checks',
      'Upload LUT (Letter of Undertaking) copy for Zero-Rated export invoices'
    ],
    members: [
      {
        userId: 'usr_rajesh_sharma_01',
        fullName: 'Rajesh Sharma',
        email: 'rajesh.sharma@sharmaeng.in',
        role: 'OWNER',
        joinedAt: '2019-04-18'
      },
      {
        userId: 'usr_anita_deshmukh_02',
        fullName: 'Anita Deshmukh, FCA',
        email: 'anita.ca@deshmukhassociates.com',
        role: 'EXTERNAL_CA',
        joinedAt: '2021-06-01'
      },
      {
        userId: 'usr_vikram_patil_03',
        fullName: 'Vikram Patil',
        email: 'vikram.p@sharmaeng.in',
        role: 'FINANCE_ADMIN',
        joinedAt: '2022-03-15'
      }
    ],
    complianceHealthScore: 84,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2025-05-10T12:00:00Z'
  },
  {
    id: 'biz_apex_cloud_02',
    legalName: 'Apex Cloud Technologies LLP',
    tradeName: 'Apex SaaS Labs',
    entityType: 'LLP',
    incorporationDate: '2022-08-11',
    registrations: {
      pan: 'AABFA4829E',
      llpin: 'AAB-8912',
      gstin: '27AABFA4829E1Z8',
      tan: 'MUMB99120C',
      msmeUdyam: 'UDYAM-MH-19-0012984'
    },
    operations: {
      state: 'Maharashtra',
      operatingCities: ['Mumbai', 'Bengaluru'],
      registeredAddress: 'Unit 402, Trade World B-Wing, BKC, Mumbai 400051',
      industry: 'Software & Technology Services',
      natureOfBusiness: 'SERVICE',
      productsServices: ['B2B SaaS', 'Cloud Integration Services'],
      hasExportActivity: true,
      hasImportActivity: false
    },
    financialProfile: {
      turnoverRange: '1_5CR_TO_5CR',
      approxAnnualTurnoverInr: 32000000,
      employeeCount: 14,
      monthlyPayrollInr: 920000,
      financialYear: '2024-2025',
      accountingSoftware: 'ZOHO_BOOKS'
    },
    profileCompletionPercentage: 74,
    missingRecommendations: [
      'Add Form 11 LLP Annual Return records',
      'Verify Foreign Inward Remittance Certificates (FIRC) for software export invoices'
    ],
    members: [
      {
        userId: 'usr_rajesh_sharma_01',
        fullName: 'Rajesh Sharma',
        email: 'rajesh.sharma@sharmaeng.in',
        role: 'FINANCE_ADMIN',
        joinedAt: '2023-01-10'
      }
    ],
    complianceHealthScore: 92,
    createdAt: '2024-02-15T00:00:00Z',
    updatedAt: '2025-04-20T10:30:00Z'
  }
];
