import React from 'react';
import { PenTool } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <PenTool className="h-8 w-8 text-indigo-600" />
            <span className="ml-2 text-2xl font-bold text-gray-900">Excalidraw</span>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-gray-600 hover:text-gray-900">Features</a>
            <a href="#" className="text-gray-600 hover:text-gray-900">Templates</a>
            <a href="#" className="text-gray-600 hover:text-gray-900">Pricing</a>
            <button className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 transition-all">
              Start Drawing
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}