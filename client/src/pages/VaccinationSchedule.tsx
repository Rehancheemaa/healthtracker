import React, { useState, useEffect } from 'react';
import styles from './VaccinationSchedule.module.css';
import { useNavigate } from 'react-router-dom';

interface Vaccine {
  id: string;
  name: string;
  date: string;
  nextDoseDate?: string;
  status: 'pending' | 'administered' | 'overdue';
  notes?: string;
  administeredBy?: string;
}

const VaccinationSchedule: React.FC = () => {
  const [vaccines, setVaccines] = useState<Vaccine[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [stats, setStats] = useState({
    total: 0,
    administered: 0,
    pending: 0,
    overdue: 0,
  });
  const navigate = useNavigate();

  useEffect(() => {
    const fetchVaccines = async () => {
      try {
        // Simulate loading
        await new Promise((resolve) => setTimeout(resolve, 500));

        // Load vaccines from localStorage
        const storedVaccines = localStorage.getItem('vaccines');
        let loadedVaccines: Vaccine[];

        if (storedVaccines) {
          loadedVaccines = JSON.parse(storedVaccines);
        } else {
          // If no data yet, initialize mock data
          loadedVaccines = [
            {
              id: '1',
              name: 'MMR (Measles, Mumps, Rubella)',
              date: '2023-01-15',
              nextDoseDate: '2024-01-15',
              status: 'administered',
              administeredBy: 'Dr. Sarah Williams',
              notes: 'No side effects observed.',
            },
            {
              id: '2',
              name: 'Influenza (Flu)',
              date: '2023-10-01',
              nextDoseDate: '2024-10-01',
              status: 'pending',
              notes: 'Next appointment scheduled for early October.',
            },
            {
              id: '5',
              name: 'Hepatitis B',
              date: '2023-03-05',
              nextDoseDate: '2024-03-05',
              status: 'overdue',
              notes: 'Follow-up missed. Contact healthcare provider.',
            },
          ];
          localStorage.setItem('vaccines', JSON.stringify(loadedVaccines));
        }

        updateStats(loadedVaccines);
        setVaccines(loadedVaccines);
      } catch (err) {
        setError('Failed to load vaccination records. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchVaccines();
  }, []);

  const updateStats = (data: Vaccine[]) => {
    setStats({
      total: data.length,
      administered: data.filter((v) => v.status === 'administered').length,
      pending: data.filter((v) => v.status === 'pending').length,
      overdue: data.filter((v) => v.status === 'overdue').length,
    });
  };

  const handleDeleteVaccine = (id: string) => {
    if (window.confirm('Are you sure you want to delete this vaccine record?')) {
      const updated = vaccines.filter((v) => v.id !== id);
      setVaccines(updated);
      updateStats(updated);
      localStorage.setItem('vaccines', JSON.stringify(updated));
    }
  };

  const handleAddVaccine = () => {
    navigate('/add-vaccine');
  };

  const formatDate = (dateString: string) =>
    new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'administered':
        return <span className={`${styles.badge} ${styles.administered}`}>Administered</span>;
      case 'pending':
        return <span className={`${styles.badge} ${styles.pending}`}>Pending</span>;
      case 'overdue':
        return <span className={`${styles.badge} ${styles.overdue}`}>Overdue</span>;
      default:
        return <span className={styles.badge}>Unknown</span>;
    }
  };

  if (loading)
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.spinner}></div>
      </div>
    );

  if (error)
    return (
      <div className={styles.errorBanner}>
        <p>{error}</p>
      </div>
    );

  return (
    <div className={styles.container}>
      {/* HEADER */}
      <div className={styles.header}>
        <h1 className={styles.pageTitle}>Vaccination Schedule</h1>
        <button className={styles.addButton} onClick={handleAddVaccine}>
          <span>＋</span> Add Vaccine
        </button>
      </div>

      {/* DASHBOARD STATS */}
      <div className={styles.statsGrid}>
        <div className={`${styles.statCard} ${styles.total}`}>
          <h3>Total Vaccines</h3>
          <p>{stats.total}</p>
        </div>
        <div className={`${styles.statCard} ${styles.administeredCard}`}>
          <h3>Administered</h3>
          <p>{stats.administered}</p>
        </div>
        <div className={`${styles.statCard} ${styles.pendingCard}`}>
          <h3>Pending</h3>
          <p>{stats.pending}</p>
        </div>
        <div className={`${styles.statCard} ${styles.overdueCard}`}>
          <h3>Overdue</h3>
          <p>{stats.overdue}</p>
        </div>
      </div>

      {/* VACCINE LIST */}
      <div className={styles.vaccineGrid}>
        {vaccines.map((vaccine) => (
          <div key={vaccine.id} className={styles.vaccineCard}>
            <div className={styles.vaccineCardHeader}>
              <h3>{vaccine.name}</h3>
              {getStatusBadge(vaccine.status)}
            </div>

            <div className={styles.vaccineDetails}>
              <p>
                <strong>Date:</strong> {formatDate(vaccine.date)}
              </p>
              {vaccine.nextDoseDate && (
                <p>
                  <strong>Next Dose:</strong> {formatDate(vaccine.nextDoseDate)}
                </p>
              )}
              {vaccine.administeredBy && (
                <p>
                  <strong>Administered By:</strong> {vaccine.administeredBy}
                </p>
              )}
              {vaccine.notes && <p className={styles.notes}>{vaccine.notes}</p>}
            </div>

            <div className={styles.cardActions}>
              <button onClick={() => handleDeleteVaccine(vaccine.id)} className={styles.deleteBtn}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VaccinationSchedule;
