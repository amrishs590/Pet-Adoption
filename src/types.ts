export interface Animal {
  id: string;
  name: string;
  type: 'dog' | 'cat' | 'other';
  breed?: string;
  age: number;
  description: string;
  imageUrl: string;
  status: 'available' | 'pending' | 'adopted';
  location: string;
  healthStatus: string;
  vaccinated: boolean;
  neutered: boolean;
  liked?: boolean;
}

export interface AdoptionRequest {
  animalId: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  experience: string;
  status: 'pending' | 'approved' | 'rejected';
}