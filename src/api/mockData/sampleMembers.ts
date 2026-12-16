import type { BusinessMembership } from '../../types';

const BIZ = 'biz_sharma_eng_01';

/** Demo membership table for Sharma Engineering. The first four are the demo sign-in accounts. */
export const SAMPLE_MEMBERS: BusinessMembership[] = [
  {
    id: 'mem_rajesh_sharma', businessId: BIZ, userId: 'usr_rajesh_sharma_01',
    email: 'rajesh.sharma@sharmaeng.in', fullName: 'Rajesh Sharma',
    role: 'OWNER', status: 'ACTIVE', joinedAt: '2025-01-10T10:00:00Z'
  },
  {
    id: 'mem_kavita_menon', businessId: BIZ, userId: 'usr_kavita_menon_04',
    email: 'kavita.menon@sharmaeng.in', fullName: 'Kavita Menon',
    role: 'FINANCE_ADMIN', status: 'ACTIVE', invitedBy: 'Rajesh Sharma',
    invitedAt: '2025-02-01T09:30:00Z', joinedAt: '2025-02-01T10:00:00Z',
    note: 'Head of accounts'
  },
  {
    id: 'mem_rohan_verma', businessId: BIZ, userId: 'usr_rohan_verma_05',
    email: 'rohan.verma@sharmaeng.in', fullName: 'Rohan Verma',
    role: 'EMPLOYEE', status: 'ACTIVE', invitedBy: 'Kavita Menon',
    invitedAt: '2025-03-04T11:00:00Z', joinedAt: '2025-03-04T15:20:00Z',
    note: 'Accounts assistant: uploads monthly records'
  },
  {
    id: 'mem_sunil_kulkarni', businessId: BIZ, userId: 'usr_sunil_kulkarni_06',
    email: 'sunil@kulkarniassociates.in', fullName: 'CA Sunil Kulkarni',
    role: 'EXTERNAL_CA', status: 'ACTIVE', invitedBy: 'Rajesh Sharma',
    invitedAt: '2025-04-02T12:00:00Z', joinedAt: '2025-04-03T09:10:00Z',
    accessExpiresAt: '2025-12-31',
    note: 'Kulkarni & Associates: GST and notice review'
  },
  {
    id: 'mem_ananya_iyer', businessId: BIZ,
    email: 'ananya.iyer@sharmaeng.in', fullName: 'Ananya Iyer',
    role: 'EMPLOYEE', status: 'INVITED', invitedBy: 'Rajesh Sharma',
    invitedAt: '2025-05-06T16:45:00Z'
  }
];
