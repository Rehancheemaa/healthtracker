import React, { useState, useEffect } from 'react';
import styles from './HealthRecordsPage.module.css';

interface HealthRecord {
  id: string;
  title: string;
  date: string;
  type: string;
  doctor?: string;
  notes?: string;
  nextDose?: string;
}

const STORAGE_KEY = 'healthTrackerRecords';

const HealthRecordsPage: React.FC = () => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [records, setRecords] = useState<HealthRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const savedRecords = localStorage.getItem(STORAGE_KEY);
      if (savedRecords) {
        setRecords(JSON.parse(savedRecords));
      } else {
        // Add sample data if no records exist
        const sampleRecords: HealthRecord[] = [
          {
            id: Date.now().toString(),
            title: 'Medical Checkup',
            date: new Date().toISOString().split('T')[0],
            type: 'checkup',
            doctor: 'Dr. Smith',
            notes: 'Routine checkup, everything looks good.'
          },
          {
            id: (Date.now() + 1).toString(),
            title: 'Vaccination',
            date: new Date().toISOString().split('T')[0],
            type: 'vaccination',
            nextDose: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
          }
        ];
        setRecords(sampleRecords);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleRecords));
      }
    } catch (error) {
      console.error('Error loading records:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!isLoading) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
      } catch (error) {
        console.error('Error saving records:', error);
      }
    }
  }, [records, isLoading]);

  const [newRecord, setNewRecord] = useState<Omit<HealthRecord, 'id'>>({ 
    title: '',
    date: new Date().toISOString().split('T')[0],
    type: 'checkup',
    doctor: '',
    notes: '',
    nextDose: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setNewRecord(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const recordToAdd = {
      ...newRecord,
      id: Date.now().toString(),
    };
    
    setRecords([...records, recordToAdd]);
    setShowAddForm(false);
    // Reset form
    setNewRecord({
      title: '',
      date: new Date().toISOString().split('T')[0],
      type: 'checkup',
      doctor: '',
      notes: '',
      nextDose: ''
    });
  };

  const handleDeleteRecord = (id: string) => {
    if (window.confirm('Are you sure you want to delete this record?')) {
      setRecords(records.filter(record => record.id !== id));
    }
  };

  if (isLoading) {
    return <div className={styles.loading}>Loading records...</div>;
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Health Records</h1>
      <div className={styles.content}>
        <div className={styles.recordsList}>
          {records.length > 0 ? (
            records.map(record => (
              <div key={record.id} className={styles.recordCard}>
                <div className={styles.recordHeader}>
                  <h3>{record.title}</h3>
                  <button 
                    onClick={() => handleDeleteRecord(record.id)}
                    className={styles.deleteButton}
                    aria-label="Delete record"
                  >
                    ×
                  </button>
                </div>
                <p>Date: {record.date}</p>
                {record.doctor && <p>Doctor: {record.doctor}</p>}
                {record.notes && <p>Notes: {record.notes}</p>}
                {record.nextDose && <p>Next dose: {record.nextDose}</p>}
              </div>
            ))
          ) : (
            <p className={styles.noRecords}>No health records found. Add your first record!</p>
          )}
        </div>
        
        {showAddForm ? (
          <form onSubmit={handleSubmit} className={styles.recordForm}>
            <h3>Add New Record</h3>
            <div className={styles.formGroup}>
              <label>Title:</label>
              <input
                type="text"
                name="title"
                value={newRecord.title}
                onChange={handleInputChange}
                required
                placeholder="e.g., Annual Checkup, Flu Shot"
              />
            </div>
            <div className={styles.formGroup}>
              <label>Date:</label>
              <input
                type="date"
                name="date"
                value={newRecord.date}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className={styles.formGroup}>
              <label>Type:</label>
              <select
                name="type"
                value={newRecord.type}
                onChange={handleInputChange}
              >
                <option value="checkup">Medical Checkup</option>
                <option value="vaccination">Vaccination</option>
                <option value="medication">Medication</option>
                <option value="test">Lab Test</option>
              </select>
            </div>
            {newRecord.type === 'checkup' ? (
              <>
                <div className={styles.formGroup}>
                  <label>Doctor:</label>
                  <input
                    type="text"
                    name="doctor"
                    value={newRecord.doctor || ''}
                    onChange={handleInputChange}
                    placeholder="Dr. Name"
                  />
                </div>
                <div className={styles.formGroup}>
                  <label>Notes:</label>
                  <textarea
                    name="notes"
                    value={newRecord.notes || ''}
                    onChange={handleInputChange}
                    placeholder="Enter any additional notes..."
                  />
                </div>
              </>
            ) : newRecord.type === 'vaccination' ? (
              <div className={styles.formGroup}>
                <label>Next Dose Date (if applicable):</label>
                <input
                  type="date"
                  name="nextDose"
                  value={newRecord.nextDose || ''}
                  onChange={handleInputChange}
                />
              </div>
            ) : null}
            <div className={styles.formActions}>
              <button type="submit" className={styles.saveButton}>
                Save Record
              </button>
              <button 
                type="button" 
                onClick={() => setShowAddForm(false)}
                className={styles.cancelButton}
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <button 
            onClick={() => setShowAddForm(true)} 
            className={styles.addButton}
          >
            + Add New Record
          </button>
        )}
      </div>
    </div>
  );
};

export default HealthRecordsPage;
