import React from 'react';
import { Pencil, Share2, Users, Layers, Palette, Cloud } from 'lucide-react';

const features = [
  {
    name: 'Intuitive Drawing',
    description: 'Effortlessly create diagrams and illustrations with our easy-to-use tools.',
    icon: Pencil,
  },
  {
    name: 'Real-time Collaboration',
    description: 'Work together with your team in real-time, no matter where they are.',
    icon: Users,
  },
  {
    name: 'Easy Sharing',
    description: 'Share your creations with a single click and collaborate seamlessly.',
    icon: Share2,
  },
  {
    name: 'Infinite Canvas',
    description: 'Never run out of space with our infinite canvas technology.',
    icon: Layers,
  },
  {
    name: 'Custom Styles',
    description: 'Personalize your drawings with custom colors, fonts, and styles.',
    icon: Palette,
  },
  {
    name: 'Cloud Storage',
    description: 'Access your drawings from anywhere with secure cloud storage.',
    icon: Cloud,
  },
];

export default function Features() {
  return (
    <div className="bg-gray-50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-4xl font-bold tracking-tight text-gray-900">
            Everything you need to create
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Powerful features that help you bring your ideas to life
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-7xl">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.name}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-4">
                  <feature.icon className="h-8 w-8 text-indigo-600" />
                  <h3 className="text-xl font-semibold text-gray-900">
                    {feature.name}
                  </h3>
                </div>
                <p className="mt-4 text-gray-600 leading-7">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}