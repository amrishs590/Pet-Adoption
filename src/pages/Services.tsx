import React from 'react';
import { Scissors, Heart, Dumbbell, Stethoscope } from 'lucide-react';

const services = [
  {
    title: 'Pet Grooming',
    description: 'Professional grooming services to keep your pet clean and healthy.',
    icon: Scissors,
  },
  {
    title: 'Veterinary Care',
    description: "24/7 veterinary services for all your pet's healthcare needs.",
    icon: Stethoscope,
  },
  {
    title: 'Pet Training',
    description: 'Expert training programs to help your pet become well-behaved.',
    icon: Dumbbell,
  },
  {
    title: 'Pet Boarding',
    description: 'Safe and comfortable boarding facilities for your pets.',
    icon: Heart,
  },
];

export function Services() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">Our Services</h1>
          <p className="mt-4 text-lg text-gray-600">Comprehensive care services for your beloved pets</p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
            >
              <service.icon className="h-8 w-8 text-rose-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}