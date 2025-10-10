import React, { useEffect, useState } from 'react';
import styles from './PetDetailsPage.module.css';

interface Pet {
  id: string;
  name: string;
  species: string;
  breed: string;
  birthDate: string;
  color: string;
  microchipId: string;
  vaccinationStatus: string;
  notes: string;
}

const PetDetailsPage: React.FC = () => {
  const [pets, setPets] = useState<Pet[]>([]);

  useEffect(() => {
    const storedPets = localStorage.getItem('pets');
    if (storedPets) {
      setPets(JSON.parse(storedPets));
    }
  }, []);

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>🐾 My Pets</h1>
      {pets.length === 0 ? (
        <p className={styles.noPets}>No pets added yet.</p>
      ) : (
        <div className={styles.petGrid}>
          {pets.map((pet) => (
            <div key={pet.id} className={styles.petCard}>
              <h3>{pet.name}</h3>
              <p><strong>Species:</strong> {pet.species}</p>
              <p><strong>Breed:</strong> {pet.breed || 'N/A'}</p>
              <p><strong>Birth Date:</strong> {pet.birthDate}</p>
              <p><strong>Color:</strong> {pet.color || 'N/A'}</p>
              <p><strong>Vaccination:</strong> {pet.vaccinationStatus || 'Unknown'}</p>
              <p className={styles.notes}>{pet.notes || 'No notes available.'}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PetDetailsPage;
