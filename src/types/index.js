export const UserType = {
  id: '',
  name: '',
  email: '',
  joinDate: '',
  preferences: {
    units: 'metric', // 'metric' | 'imperial'
    notifications: false,
    theme: 'light' // 'light' | 'dark'
  }
};

export const CarbonEntryType = {
  id: '',
  category: '', // 'transport' | 'energy' | 'food' | 'waste'
  type: '',
  amount: 0,
  unit: '',
  emissions: 0,
  date: '',
  description: ''
};

export const GoalType = {
  id: '',
  title: '',
  description: '',
  targetReduction: 0, // percentage
  deadline: '',
  currentProgress: 0,
  isActive: false,
  createdAt: ''
};

export const AlertType = {
  id: '',
  type: '', // 'reminder' | 'achievement' | 'warning' | 'tip'
  title: '',
  message: '',
  isRead: false,
  createdAt: '',
  priority: 'low' // 'low' | 'medium' | 'high'
};

export const DashboardDataType = {
  totalEmissions: 0,
  monthlyEmissions: [], // { month: string, emissions: number }[]
  categoryBreakdown: [], // { category: string, emissions: number, percentage: number }[]
  weeklyTrend: [] // { day: string, emissions: number }[]
};