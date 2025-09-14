import React from 'react';
import { ShoppingBag } from 'lucide-react';

export function Shop() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <ShoppingBag className="mx-auto h-12 w-12 text-rose-600" />
          <h1 className="mt-4 text-3xl font-bold text-gray-900">Pet Shop</h1>
          <p className="mt-2 text-lg text-gray-600">Coming soon! We're working on bringing you the best pet supplies.</p>
        </div>
      </div>
    </div>
  );
}