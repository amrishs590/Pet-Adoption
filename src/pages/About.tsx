// import React from 'react';
import { Heart, Users, Award, Clock } from "lucide-react";

export function About() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-rose-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">About PawFinder</h1>
          <p className="text-xl max-w-2xl mx-auto">
            Dedicated to finding loving homes for street animals and promoting
            responsible pet ownership.
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { icon: Heart, label: "Pets Adopted", value: "500+" },
            { icon: Users, label: "Happy Families", value: "450+" },
            { icon: Award, label: "Years Experience", value: "5+" },
            { icon: Clock, label: "Hours Dedicated", value: "10,000+" },
          ].map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-lg p-6 text-center"
            >
              <stat.icon className="h-8 w-8 text-rose-600 mx-auto mb-4" />
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Mission */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">Our Mission</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            To create a world where every street animal finds a loving home, and
            to promote compassion and responsible pet ownership in our
            community.
          </p>
        </div>
      </div>
    </div>
  );
}
