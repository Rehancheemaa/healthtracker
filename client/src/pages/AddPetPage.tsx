import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './AddPetPage.module.css';

const AddPetPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    species: '',
    breed: '',
    birthDate: '',
    color: '',
    microchipId: '',
    vaccinationStatus: '',
    notes: '',
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Generate unique ID for the pet
      const newPet = { id: Date.now().toString(), ...formData };

      // Get existing pets from localStorage
      const existing = localStorage.getItem('pets');
      const pets = existing ? JSON.parse(existing) : [];

      // Add new pet to the array
      pets.push(newPet);

      // Save updated list back to localStorage
      localStorage.setItem('pets', JSON.stringify(pets));

      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 800));

      // Navigate to the pet list page (or details page if you prefer)
      navigate('/pet-list');
    } catch (err) {
      setError('Failed to add pet. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.pageContainer}>
        <div className={styles.header}>
          <h1 className={styles.title}> Add New Pet</h1>
          <p className={styles.subtitle}>
            Provide your pet’s information to create their digital profile.
          </p>
        </div>

        <div className={styles.formContainer}>
          {error && <div className={styles.error}>{error}</div>}

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.grid}>
              {/* Pet Name */}
              <div className={styles.formGroup}>
                <label htmlFor="name" className={styles.label}>Pet Name *</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className={styles.input}
                  placeholder="Enter pet's name"
                  disabled={loading}
                />
              </div>

              {/* Species */}
              <div className={styles.formGroup}>
                <label htmlFor="species" className={styles.label}>Species *</label>
                <select
                  id="species"
                  name="species"
                  required
                  value={formData.species}
                  onChange={handleChange}
                  className={styles.select}
                  disabled={loading}
                >
                  <option value="">Select species</option>
                  <option value="Dog">Dog</option>
                  <option value="Cat">Cat</option>
                  <option value="Bird">Bird</option>
                  <option value="Rabbit">Rabbit</option>
                  <option value="Fish">Fish</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Breed */}
              <div className={styles.formGroup}>
                <label htmlFor="breed" className={styles.label}>Breed</label>
                <input
                  id="breed"
                  name="breed"
                  type="text"
                  value={formData.breed}
                  onChange={handleChange}
                  className={styles.input}
                  placeholder="e.g., Golden Retriever"
                  disabled={loading}
                />
              </div>

              {/* Birth Date */}
              <div className={styles.formGroup}>
                <label htmlFor="birthDate" className={styles.label}>Birth Date *</label>
                <input
                  id="birthDate"
                  name="birthDate"
                  type="date"
                  required
                  value={formData.birthDate}
                  onChange={handleChange}
                  className={styles.input}
                  disabled={loading}
                />
              </div>

              {/* Color */}
              <div className={styles.formGroup}>
                <label htmlFor="color" className={styles.label}>Color/Markings</label>
                <input
                  id="color"
                  name="color"
                  type="text"
                  value={formData.color}
                  onChange={handleChange}
                  className={styles.input}
                  placeholder="e.g., Black & White"
                  disabled={loading}
                />
              </div>

              {/* Microchip */}
              <div className={styles.formGroup}>
                <label htmlFor="microchipId" className={styles.label}>Microchip ID</label>
                <input
                  id="microchipId"
                  name="microchipId"
                  type="text"
                  value={formData.microchipId}
                  onChange={handleChange}
                  className={styles.input}
                  placeholder="e.g., 985141001234567"
                  disabled={loading}
                />
              </div>

              {/* Vaccination Status */}
              <div className={styles.formGroup}>
                <label htmlFor="vaccinationStatus" className={styles.label}>Vaccination Status</label>
                <select
                  id="vaccinationStatus"
                  name="vaccinationStatus"
                  value={formData.vaccinationStatus}
                  onChange={handleChange}
                  className={styles.select}
                  disabled={loading}
                >
                  <option value="">Select status</option>
                  <option value="Fully Vaccinated">Fully Vaccinated</option>
                  <option value="Partially Vaccinated">Partially Vaccinated</option>
                  <option value="Not Vaccinated">Not Vaccinated</option>
                </select>
              </div>

              {/* Notes */}
              <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                <label htmlFor="notes" className={styles.label}>Additional Notes</label>
                <textarea
                  id="notes"
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  className={styles.textarea}
                  placeholder="Health conditions, habits, etc."
                  rows={3}
                  disabled={loading}
                />
              </div>
            </div>

            {/* Buttons */}
            <div className={styles.buttonGroup}>
              <button
                type="button"
                onClick={() => navigate(-1)}
                className={styles.cancelButton}
              >
                Cancel
              </button>
              <button
                type="submit"
                className={styles.submitButton}
                disabled={loading}
              >
                {loading ? 'Adding...' : 'Add Pet'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddPetPage;
