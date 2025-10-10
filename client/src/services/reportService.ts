import api from './api';

interface HealthMetric {
  month: string;
  value: number;
}

interface VaccinationStatus {
  name: string;
  value: number;
  color: string;
}

interface Activity {
  title: string;
  date: string;
  status: 'Completed' | 'Scheduled' | 'Pending';
}

interface ReportData {
  overallScore: number;
  scoreChange: number;
  healthMetrics: HealthMetric[];
  vaccinationStatus: VaccinationStatus[];
  recentActivities: Activity[];
  children: Array<{
    name: string;
    age: number;
    lastCheckup: string;
    nextVaccine: string;
  }>;
  upcomingVaccines: Array<{
    name: string;
    dueDate: string;
    status: 'Upcoming' | 'Overdue' | 'Completed';
  }>;
}

export const fetchReportData = async (): Promise<ReportData> => {
  try {
    // Fetch data from multiple endpoints in parallel
    const [
      childrenResponse, 
      vaccinesResponse, 
      recordsResponse,
      activitiesResponse
    ] = await Promise.all([
      api.get('/children'),
      api.get('/vaccines'),
      api.get('/records'),
      api.get('/activities')
    ]);

    const children = childrenResponse.data;
    const vaccines = vaccinesResponse.data;
    const records = recordsResponse.data;
    const activities = activitiesResponse.data;

    // Calculate overall health score based on records
    const overallScore = calculateHealthScore(records);
    
    // Get health metrics for the last 6 months
    const healthMetrics = getHealthMetrics(records);
    
    // Calculate vaccination status
    const vaccinationStatus = calculateVaccinationStatus(vaccines);
    
    // Get recent activities
    const recentActivities = activities
      .sort((a: any, b: any) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 5);

    // Calculate score change (mock for now)
    const scoreChange = calculateScoreChange(records);

    // Get upcoming vaccines
    const upcomingVaccines = getUpcomingVaccines(vaccines);

    return {
      overallScore,
      scoreChange,
      healthMetrics,
      vaccinationStatus,
      recentActivities,
      children,
      upcomingVaccines
    };
  } catch (error) {
    console.error('Error fetching report data:', error);
    throw error;
  }
};

// Helper functions
const calculateHealthScore = (records: any[]): number => {
  if (!records || records.length === 0) return 0;
  
  // Simple average of all health scores
  const total = records.reduce((sum, record) => {
    return sum + (record.healthScore || 0);
  }, 0);
  
  return Math.round(total / records.length);
};

const getHealthMetrics = (records: any[]): HealthMetric[] => {
  // Group records by month and calculate average score per month
  const monthlyAverages: Record<string, { sum: number; count: number }> = {};
  
  records.forEach(record => {
    const date = new Date(record.date);
    const monthYear = `${date.toLocaleString('default', { month: 'short' })} ${date.getFullYear()}`;
    
    if (!monthlyAverages[monthYear]) {
      monthlyAverages[monthYear] = { sum: 0, count: 0 };
    }
    
    monthlyAverages[monthYear].sum += record.healthScore || 0;
    monthlyAverages[monthYear].count++;
  });
  
  // Convert to array and calculate averages
  return Object.entries(monthlyAverages)
    .map(([month, { sum, count }]) => ({
      month: month.split(' ')[0], // Just the month abbreviation
      value: Math.round(sum / count)
    }))
    .sort((a, b) => {
      // Sort by date
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      return months.indexOf(a.month) - months.indexOf(b.month);
    })
    .slice(-6); // Get last 6 months
};

const calculateVaccinationStatus = (vaccines: any[]): VaccinationStatus[] => {
  const statusCounts = {
    completed: 0,
    pending: 0,
    overdue: 0
  };

  const now = new Date();
  
  vaccines.forEach(vaccine => {
    const dueDate = new Date(vaccine.dueDate);
    
    if (vaccine.status === 'Completed') {
      statusCounts.completed++;
    } else if (dueDate < now) {
      statusCounts.overdue++;
    } else {
      statusCounts.pending++;
    }
  });

  return [
    { name: 'Completed', value: statusCounts.completed, color: '#48bb78' },
    { name: 'Pending', value: statusCounts.pending, color: '#ecc94b' },
    { name: 'Overdue', value: statusCounts.overdue, color: '#f56565' }
  ];
};

const calculateScoreChange = (records: any[]): number => {
  if (records.length < 2) return 0;
  
  // Sort records by date
  const sortedRecords = [...records].sort((a, b) => 
    new Date(a.date).getTime() - new Date(b.date).getTime()
  );
  
  // Get first and last month's average scores
  const firstMonth = sortedRecords[0];
  const lastMonth = sortedRecords[sortedRecords.length - 1];
  
  const firstMonthScore = firstMonth.healthScore || 0;
  const lastMonthScore = lastMonth.healthScore || 0;
  
  if (firstMonthScore === 0) return 0;
  
  return Math.round(((lastMonthScore - firstMonthScore) / firstMonthScore) * 100);
};

const getUpcomingVaccines = (vaccines: any[]) => {
  const now = new Date();
  const nextMonth = new Date();
  nextMonth.setMonth(now.getMonth() + 1);
  
  return vaccines
    .filter(vaccine => {
      const dueDate = new Date(vaccine.dueDate);
      return dueDate >= now && dueDate <= nextMonth;
    })
    .map(vaccine => ({
      name: vaccine.name,
      dueDate: new Date(vaccine.dueDate).toLocaleDateString(),
      status: 'Upcoming' as const
    }));
};
