import React from 'react';
import { EyeIcon, ShieldCheckIcon, GlobeAltIcon } from './icons/FeatureIcons';

const capabilities = [
  {
    icon: <EyeIcon />,
    title: 'Autonomous Surveillance',
    description: 'AI-powered real-time object detection and tracking for persistent, intelligent monitoring over vast areas.',
  },
  {
    icon: <ShieldCheckIcon />,
    title: 'Secure Data Links',
    description: 'End-to-end encrypted communication channels ensuring secure, jam-resistant data transmission in contested environments.',
  },
  {
    icon: <GlobeAltIcon />,
    title: 'All-Terrain Operations',
    description: 'Robust, weather-sealed platforms designed to perform flawlessly in the most demanding terrains and conditions, day or night.',
  },
];

export const Capabilities: React.FC = () => {
  return (
    <section id="capabilities" className="py-20 md:py-28 bg-brand-charcoal">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12 animate-on-scroll">
          <h2 className="text-3xl md:text-4xl font-bold">Core Capabilities</h2>
          <p className="text-gray-400 mt-2">Engineered for the missions of tomorrow.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {capabilities.map((item, index) => (
            <div
              key={item.title}
              className="bg-brand-dark p-8 rounded-lg border border-gray-800 transition-all duration-300 hover:border-brand-orange hover:-translate-y-2 animate-on-scroll"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="text-brand-orange mb-4">{item.icon}</div>
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p className="text-gray-400">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
