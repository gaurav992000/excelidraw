import React from 'react';
import { Pencil, Share2, Users } from 'lucide-react';

export default function Hero() {
  return (
    <div className="relative overflow-hidden bg-white">
      <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/2">
            <h1 className="text-5xl font-bold tracking-tight text-gray-900 sm:text-6xl">
              Collaborate and Create Together
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Create beautiful diagrams, wireframes, and illustrations with our intuitive drawing tool. Perfect for teams, designers, and creative minds.
            </p>
            <div className="mt-10 flex items-center gap-x-6">
              <button className="rounded-md bg-indigo-600 px-8 py-3 text-lg font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 transition-all">
                Start Drawing
              </button>
              <button className="text-lg font-semibold leading-6 text-gray-900 hover:text-indigo-600 transition-all">
                Learn more <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
          <div className="lg:w-1/2">
            <div className="relative">
              <div className="aspect-[4/3] bg-gray-50 rounded-xl shadow-lg overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80"
                  alt="Collaborative drawing"
                  className="object-cover w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}