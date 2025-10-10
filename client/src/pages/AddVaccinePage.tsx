import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './AddVaccinePage.module.css';

interface VaccineFormData {
  name: string;
  date: string;
  nextDoseDate: string;
  status: 'pending' | 'administered' | 'overdue';
  notes: string;
  administeredBy: string;
}

const commonVaccines = [
  'BCG',
  'Hepatitis B (HepB)',
  'DTaP (Diphtheria, Tetanus, Pertussis)',
  'Hib (Haemophilus influenzae type b)',
  'IPV (Inactivated Polio Vaccine)',
  'PCV (Pneumococcal Conjugate Vaccine)',
  'Rotavirus',
  'MMR (Measles, Mumps, Rubella)',
  'Varicella (Chickenpox)',
  'Hepatitis A (HepA)',
  'Influenza (Flu)',
  'COVID-19',
  'HPV (Human Papillomavirus)',
  'Meningococcal',
  'Tdap (Tetanus, Diphtheria, Pertussis)',
  'Shingles',
  'Pneumococcal Polysaccharide (PPSV23)',
  'Japanese Encephalitis',
  'Rabies',
  'Yellow Fever',
  'Typhoid',
  'Cholera',
  'Other'
];

const AddVaccinePage: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<VaccineFormData>({
    name: '',
    date: new Date().toISOString().split('T')[0],
    nextDoseDate: '',
    status: 'pending',
    notes: '',
    administeredBy: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
  
    try {
      // Generate a unique ID
      const newVaccine = { id: Date.now().toString(), ...formData };
  
      // Load current vaccines
      const existing = localStorage.getItem('vaccines');
      const vaccines = existing ? JSON.parse(existing) : [];
  
      // Add new vaccine
      vaccines.push(newVaccine);
  
      // Save back to localStorage
      localStorage.setItem('vaccines', JSON.stringify(vaccines));
  
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
  
      // Navigate back to schedule page
      navigate('/vaccinations');
    } catch (err) {
      setError('Failed to add vaccine. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };
  
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Add New Vaccine</h1>
        <p className={styles.subtitle}>
          Fill in the details below to add a new vaccine record.
        </p>
      </div>

      {error && (
        <div className={styles.errorContainer}>
          <svg 
            className={styles.errorIcon} 
            fill="currentColor" 
            viewBox="0 0 20 20"
          >
            <path 
              fillRule="evenodd" 
              d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" 
              clipRule="evenodd" 
            />
          </svg>
          <p className={styles.errorText}>{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className={styles.vaccineForm}>
        <div className={styles.formGroup}>
          <label htmlFor="name" className={styles.formLabel}>
            Vaccine Name <span className={styles.required}>*</span>
          </label>
          <select
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={styles.formInput}
            required
          >
            <option value="">Select a vaccine...</option>
            {commonVaccines.map((vaccine) => (
              <option key={vaccine} value={vaccine}>
                {vaccine}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.formRow}>
          <div className={styles.formGroup}>
            <label htmlFor="date" className={styles.formLabel}>
              Date Administered <span className={styles.required}>*</span>
            </label>
            <input
              type="date"
              id="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className={styles.formInput}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="nextDoseDate" className={styles.formLabel}>
              Next Dose Date
            </label>
            <input
              type="date"
              id="nextDoseDate"
              name="nextDoseDate"
              value={formData.nextDoseDate}
              onChange={handleChange}
              className={styles.formInput}
            />
          </div>
        </div>

        <div className={styles.formRow}>
          <div className={styles.formGroup}>
            <label htmlFor="status" className={styles.formLabel}>
              Status <span className={styles.required}>*</span>
            </label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
              className={styles.formSelect}
              required
            >
              <option value="pending">Pending</option>
              <option value="administered">Administered</option>
              <option value="overdue">Overdue</option>
            </select>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="administeredBy" className={styles.formLabel}>
              Administered By
            </label>
            <input
              type="text"
              id="administeredBy"
              name="administeredBy"
              value={formData.administeredBy}
              onChange={handleChange}
              className={styles.formInput}
              placeholder="e.g., Dr, City Hospital"
            />
          </div>
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="notes" className={styles.formLabel}>
            Notes
          </label>
          <textarea
            id="notes"
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            className={styles.formTextarea}
            rows={4}
            placeholder="Any additional notes or observations..."
          />
        </div>

        <div className={styles.formActions}>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className={styles.secondaryButton}
            disabled={isSubmitting}
          >
            Cancel
          </button>
          <button
            type="submit"
            className={styles.primaryButton}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Saving...' : 'Save Vaccine'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddVaccinePage;
