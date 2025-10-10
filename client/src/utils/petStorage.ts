// src/utils/petStorage.ts
const PETS_STORAGE_KEY = 'petsData';

export interface Pet {
  id: string;
  name: string;
  species: string;
  breed: string;
  birthDate: string;
  color: string;
  microchipId: string;
  vaccinationStatus: string;
  notes: string;
  medicalConditions: string;
  createdAt: string;
}

export const savePet = (pet: Omit<Pet, 'id' | 'createdAt'>): Pet => {
  const pets = getPets();
  const newPet: Pet = {
    ...pet,
    id: Date.now().toString(),
    createdAt: new Date().toISOString()
  };
  const updatedPets = [...pets, newPet];
  localStorage.setItem(PETS_STORAGE_KEY, JSON.stringify(updatedPets));
  return newPet;
};

export const getPets = (): Pet[] => {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(PETS_STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const getPetById = (id: string): Pet | undefined => {
  const pets = getPets();
  return pets.find(pet => pet.id === id);
};