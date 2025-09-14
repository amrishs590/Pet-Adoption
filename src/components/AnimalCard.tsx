import React from 'react';
import { Heart, MapPin, Wine as Vaccine, Scissors } from 'lucide-react';
import { Animal } from '../types';
interface AnimalCardProps {
  animal: Animal;
  onAdopt: (animal: Animal) => void;
}
export function AnimalCard({ animal, onAdopt }: AnimalCardProps) {
  return (
    <div className="bg-white rounded-lg overflow-hidden transition-all duration-300 hover:shadow-xl border border-gray-200">
      <div className="relative">
        <img 
          src={animal.imageUrl} 
          alt={animal.name} 
          className="w-full h-48 object-cover"
        />
        <div className="absolute bottom-2 left-2">
          <span className={`
            px-3 py-1 rounded-full text-sm font-medium
            ${animal.status === 'available' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}
          `}>
            {animal.status === 'available' ? 'Available' : 'Pending'}
          </span>
        </div>
      </div>
      
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-semibold text-gray-900">{animal.name}</h3>
          <span className="text-rose-600 font-medium">{animal.age} year{animal.age !== 1 ? 's' : ''}</span>
        </div>
        
        <p className="text-gray-600 mb-3">{animal.breed || animal.type}</p>
        
        <div className="flex items-center gap-1 text-gray-500 text-sm mb-3">
          <MapPin size={16} />
          <span>{animal.location}</span>
        </div>
        
        <div className="flex gap-2 mb-4">
          {animal.vaccinated && (
            <div className="flex items-center gap-1 bg-blue-50 text-blue-700 px-2 py-1 rounded-full text-xs">
              <Vaccine size={14} />
              <span>Vaccinated</span>
            </div>
          )}
          {animal.neutered && (
            <div className="flex items-center gap-1 bg-purple-50 text-purple-700 px-2 py-1 rounded-full text-xs">
              <Scissors size={14} />
              <span>Neutered</span>
            </div>
          )}
        </div>
        
        <button
          onClick={() => onAdopt(animal)}
          className="w-full bg-rose-600 hover:bg-rose-700 text-white py-2 px-4 rounded-md flex items-center justify-center gap-2 transition-colors"
        >
          <Heart size={18} />
          Adopt Me
        </button>
      </div>
    </div>
  );
}