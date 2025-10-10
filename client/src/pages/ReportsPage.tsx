
import React, { useState, useEffect } from 'react';
import styles from './ReportsPage.module.css';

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
  status: 'Completed' | 'Scheduled' | 'Pending' | string;
}

interface Child {
  id: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: string;
  bloodType: string;
  medicalConditions: string;
  allergies: string;
}

interface Pet {
  id: string;
  name: string;
  species: string;
  breed: string;
  birthDate: string;
  vaccinationStatus: string;
}

interface Vaccine {
  id: string;
  name: string;
  date: string;
  status: 'administered' | 'pending' | 'overdue';
  nextDoseDate?: string;
}

interface ReportData {
  overallScore: number;
  scoreChange: number;
  healthMetrics: HealthMetric[];
  vaccinationStatus: VaccinationStatus[];
  recentActivities: Activity[];
  children: Child[];
  upcomingVaccines: Vaccine[];
  pets: Pet[];
  totalVaccinations: number;
}

const ReportsPage: React.FC = () => {
  const [reportData, setReportData] = useState<ReportData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadReportData = () => {
      try {
        setLoading(true);
        
        // Load data from localStorage
        const children = JSON.parse(localStorage.getItem('children') || '[]');
        const pets = JSON.parse(localStorage.getItem('pets') || '[]');
        const vaccines = JSON.parse(localStorage.getItem('vaccines') || '[]');
        
        // Calculate metrics
        const totalVaccinations = vaccines.length;
        
        // Calculate upcoming vaccines (due in next 30 days)
        const today = new Date();
        const nextMonth = new Date();
        nextMonth.setDate(today.getDate() + 30);
        
        const upcomingVaccines = vaccines.filter((v: Vaccine) => {
          if (!v.nextDoseDate) return false;
          const dueDate = new Date(v.nextDoseDate);
          return dueDate >= today && dueDate <= nextMonth;
        });
        
        // Calculate vaccination status
        const vaccinationStatus = [
          { name: 'Administered', value: vaccines.filter((v: Vaccine) => v.status === 'administered').length, color: '#4CAF50' },
          { name: 'Pending', value: vaccines.filter((v: Vaccine) => v.status === 'pending').length, color: '#FFC107' },
          { name: 'Overdue', value: vaccines.filter((v: Vaccine) => v.status === 'overdue').length, color: '#F44336' },
        ];
        
        // Generate recent activities
        const recentActivities: Activity[] = [
          ...children.slice(0, 3).map((child: Child) => ({
            title: `${child.firstName} ${child.lastName} added`,
            date: new Date().toISOString().split('T')[0],
            status: 'Completed'
          })),
          ...pets.slice(0, 2).map((pet: Pet) => ({
            title: `Pet ${pet.name} added`,
            date: new Date().toISOString().split('T')[0],
            status: 'Completed'
          }))
        ].sort(() => 0.5 - Math.random()).slice(0, 5);
        
        // Calculate health metrics (mock data for now)
        const healthMetrics = Array.from({ length: 6 }, (_, i) => ({
          month: new Date(new Date().setMonth(new Date().getMonth() - (5 - i))).toLocaleString('default', { month: 'short' }),
          value: Math.floor(Math.random() * 100) + 50
        }));
        
        setReportData({
          overallScore: Math.min(100, Math.max(0, 75 + Math.floor(Math.random() * 30) - 15)),
          scoreChange: Math.floor(Math.random() * 10) - 5,
          healthMetrics,
          vaccinationStatus,
          recentActivities,
          children,
          upcomingVaccines,
          pets,
          totalVaccinations
        });
        
      } catch (err) {
        console.error('Failed to load report data:', err);
        setError('Failed to load report data. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    loadReportData();
    const interval = setInterval(loadReportData, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  if (loading) return <div className={styles.loading}>Loading report data...</div>;
  if (error) return <div className={styles.error}>{error}</div>;
  if (!reportData) return <div className={styles.error}>No report data available</div>;

const { 
  overallScore, 
  scoreChange, 
  healthMetrics = [], 
  vaccinationStatus = [], 
  recentActivities = [],
  children = [],
  upcomingVaccines = [],
  pets = [],
  totalVaccinations = 0
} = reportData;

const isScorePositive = scoreChange >= 0;

const averageAge = children.length > 0 
  ? Math.round(children.reduce((sum, child) => {
      const birthDate = new Date(child.dateOfBirth);
      const ageInMs = Date.now() - birthDate.getTime();
      const ageInYears = ageInMs / (1000 * 60 * 60 * 24 * 365.25);
      return sum + ageInYears;
    }, 0) / children.length * 10) / 10 
  : 0;

return (
  <div className={styles.container}>
    <h1 className={styles.title}>Health Reports Dashboard</h1>
    
    <div className={styles.summary}>
      <div className={styles.summaryItem}>
        <h3>Total Children</h3>
        <div className={styles.summaryValue}>{children.length}</div>
      </div>
      <div className={styles.summaryItem}>
        <h3>Total Pets</h3>
        <div className={styles.summaryValue}>{pets.length}</div>
      </div>
      <div className={styles.summaryItem}>
        <h3>Vaccinations</h3>
        <div className={styles.summaryValue}>{totalVaccinations}</div>
      </div>
    </div>
    
    <div className={styles.grid}>
      {/* Health Score Card */}
      <div className={styles.card}>
        <h3>Overall Health Score</h3>
        <div className={styles.score}>
          {overallScore}<small>/100</small>
        </div>
        <div className={styles.scoreChange}>
          <span className={isScorePositive ? styles.positive : styles.negative}>
            {isScorePositive ? '↑' : '↓'} {Math.abs(scoreChange)}%
          </span> from last month
        </div>
      </div>

      {/* Vaccination Status */}
      <div className={styles.card}>
        <h3>Vaccination Status</h3>
        <div className={styles.vaccinationStatus}>
          {vaccinationStatus.map((item, index) => (
            <div key={index} className={styles.vaccinationItem}>
              <div className={styles.vaccinationLabel}>
                <span 
                  className={styles.vaccinationDot} 
                  style={{ backgroundColor: item.color }}
                />
                {item.name}
              </div>
              <div className={styles.vaccinationValue}>{item.value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Upcoming Vaccines */}
      <div className={`${styles.card} ${styles.fullWidth}`}>
        <h3>Upcoming Vaccinations</h3>
        {upcomingVaccines.length > 0 ? (
          <div className={styles.vaccineList}>
            {upcomingVaccines.slice(0, 3).map((vaccine, index) => (
              <div key={index} className={styles.vaccineItem}>
                <div>
                  <strong>{vaccine.name}</strong>
                  <div className={styles.vaccineDate}>
                    Due: {new Date(vaccine.nextDoseDate || '').toLocaleDateString()}
                  </div>
                </div>
                <span className={`${styles.statusBadge} ${styles[vaccine.status]}`}>
                  {vaccine.status.charAt(0).toUpperCase() + vaccine.status.slice(1)}
                </span>
              </div>
            ))}
            {upcomingVaccines.length > 3 && (
              <div className={styles.moreItems}>
                +{upcomingVaccines.length - 3} more vaccinations
              </div>
            )}
          </div>
        ) : (
          <p className={styles.noData}>No upcoming vaccinations</p>
        )}
      </div>

      {/* Recent Activities */}
      <div className={`${styles.card} ${styles.fullWidth}`}>
        <h3>Recent Activities</h3>
        {recentActivities.length > 0 ? (
          <ul className={styles.activityList}>
            {recentActivities.map((activity, index) => (
              <li key={index} className={styles.activityItem}>
                <div className={styles.activityIcon}>•</div>
                <div className={styles.activityContent}>
                  <div className={styles.activityTitle}>{activity.title}</div>
                  <div className={styles.activityDate}>
                    {new Date(activity.date).toLocaleDateString()}
                    <span className={`${styles.statusBadge} ${styles[activity.status.toLowerCase()]}`}>
                      {activity.status}
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className={styles.noData}>No recent activities</p>
        )}
      </div>
    </div>
  </div>
);
};

export default ReportsPage;