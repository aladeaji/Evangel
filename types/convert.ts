export type FollowUpStatus = 'pending' | 'contacted';

export interface Convert {
  id: string;
  name: string;
  phone: string;
  followUpLeader: string;
  notes: string;
  status: FollowUpStatus;
  createdAt: string;
}

export interface ConvertFormData {
  name: string;
  phone: string;
  followUpLeader: string;
  notes: string;
}

export interface DashboardStats {
  totalConverts: number;
  activeLeaders: number;
  contactedConverts: number;
  completionRate: number;
  pendingConverts: number;
}
