import React, { useState } from "react";
import { Search } from "lucide-react";
import { animals } from "../data";
import { Animal } from "../types";
import { AnimalCard } from "../components/AnimalCard";
import { AdoptionForm } from "../components/AdoptionForm";

export function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedAnimal, setSelectedAnimal] = useState<Animal | null>(null);
  const [filter, setFilter] = useState<"all" | "dog" | "cat">("all");
  const [showFilters, setShowFilters] = useState(false);
  const [ageRange, setAgeRange] = useState<[number, number]>([0, 10]);
  const [selectedBreeds, setSelectedBreeds] = useState<string[]>([]);
  const [selectedLocation, setSelectedLocation] = useState<string>("all");

  const breeds = [
    ...new Set(animals.map((animal) => animal.breed).filter(Boolean)),
  ];
  const locations = [...new Set(animals.map((animal) => animal.location))];

  const filteredAnimals = animals
    .filter((animal) => {
      const matchesSearch =
        animal.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        animal.breed?.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = filter === "all" || animal.type === filter;
      const matchesAge = animal.age >= ageRange[0] && animal.age <= ageRange[1];
      const matchesBreed =
        selectedBreeds.length === 0 ||
        (animal.breed && selectedBreeds.includes(animal.breed));
      const matchesLocation =
        selectedLocation === "all" || animal.location === selectedLocation;

      return (
        matchesSearch &&
        matchesType &&
        matchesAge &&
        matchesBreed &&
        matchesLocation
      );
    })
    .map((animal) => ({
      ...animal,
    }));

  const handleAdoptSubmit = (formData: any) => {
    console.log("Adoption form submitted:", formData);
    alert("Thank you for your application! We will contact you soon.");
    setSelectedAnimal(null);
  };

  return (
    <>
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-rose-50 to-rose-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Find Your Perfect Pet Companion
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Adopt a furry friend and give them a forever home
            </p>
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by name or breed..."
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-rose-500"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        {/* Filters */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-4 items-center justify-between">
            <div className="flex flex-wrap gap-2">
              <button
                className={`px-4 py-2 rounded-full ${
                  filter === "all"
                    ? "bg-rose-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
                onClick={() => setFilter("all")}
              >
                All Pets
              </button>
              <button
                className={`px-4 py-2 rounded-full ${
                  filter === "dog"
                    ? "bg-rose-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
                onClick={() => setFilter("dog")}
              >
                Dogs
              </button>
              <button
                className={`px-4 py-2 rounded-full ${
                  filter === "cat"
                    ? "bg-rose-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
                onClick={() => setFilter("cat")}
              >
                Cats
              </button>
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-rose-600"
            >
            </button>
          </div>

          {showFilters && (
            <div className="mt-4 bg-white p-6 rounded-lg border space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Age Range
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min="0"
                      max="10"
                      value={ageRange[0]}
                      onChange={(e) =>
                        setAgeRange([Number(e.target.value), ageRange[1]])
                      }
                      className="w-20 px-2 py-1 border border-gray-300 rounded-md"
                    />
                    <span>to</span>
                    <input
                      type="number"
                      min="0"
                      max="10"
                      value={ageRange[1]}
                      onChange={(e) =>
                        setAgeRange([ageRange[0], Number(e.target.value)])
                      }
                      className="w-20 px-2 py-1 border border-gray-300 rounded-md"
                    />
                    <span>years</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Breed
                  </label>
                  <select
                    multiple
                    value={selectedBreeds}
                    onChange={(e) =>
                      setSelectedBreeds(
                        Array.from(
                          e.target.selectedOptions,
                          (option) => option.value
                        )
                      )
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  >
                    {breeds.map((breed) => (
                      <option key={breed} value={breed}>
                        {breed}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Location
                  </label>
                  <select
                    value={selectedLocation}
                    onChange={(e) => setSelectedLocation(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  >
                    <option value="all">All Locations</option>
                    {locations.map((location) => (
                      <option key={location} value={location}>
                        {location}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={() => {
                    setFilter("all");
                    setAgeRange([0, 10]);
                    setSelectedBreeds([]);
                    setSelectedLocation("all");
                  }}
                  className="text-rose-600 hover:text-rose-700"
                >
                  Reset Filters
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Animals Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredAnimals.map((animal) => (
            <AnimalCard
              key={animal.id}
              animal={animal}
              onAdopt={() => setSelectedAnimal(animal)}
            />
          ))}
        </div>

        {filteredAnimals.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              No pets found matching your criteria.
            </p>
          </div>
        )}

        {/* Adoption Form Modal */}
        {selectedAnimal && (
          <AdoptionForm
            animal={selectedAnimal}
            onClose={() => setSelectedAnimal(null)}
            onSubmit={handleAdoptSubmit}
          />
        )}
      </main>
    </>
  );
}
