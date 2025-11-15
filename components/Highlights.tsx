import React from 'react';
import { CheckBadgeIcon } from './icons/FeatureIcons';


const highlights = [
  {
    title: 'Military-Grade Durability',
    description: 'Built to MIL-STD-810G standards for operation in extreme conditions.',
  },
  {
    title: 'Advanced Onboard AI',
    description: 'Enables complex decision-making and target analysis without human intervention.',
  },
  {
    title: 'Modular Payload System',
    description: 'Easily adapt to diverse mission requirements with hot-swappable sensor packages.',
  },
];


export const Highlights: React.FC = () => {
  return (
    <section id="highlights" className="py-20 md:py-28 bg-brand-dark">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <div className="animate-on-scroll">
          <h2 className="text-3xl md:text-4xl font-bold">Engineered for Excellence</h2>
          <p className="mt-4 text-gray-400 text-lg">
            Every component is meticulously designed and tested to exceed industry standards, ensuring superior performance and unwavering reliability when it matters most.
          </p>
        </div>
        <div className="space-y-8">
          {highlights.map((item, index) => (
            <div
              key={item.title}
              className="flex items-start animate-on-scroll"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="flex-shrink-0 text-brand-orange mt-1">
                <CheckBadgeIcon />
              </div>
              <div className="ml-4">
                <h3 className="text-xl font-bold">{item.title}</h3>
                <p className="text-gray-400 mt-1">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
