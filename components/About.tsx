import React from 'react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-32 bg-brand-dark">
      <div className="container mx-auto px-6 text-center animate-on-scroll">
        <h2 className="text-3xl md:text-4xl font-bold">
          Redefining Aerial Intelligence
        </h2>
        <div className="w-20 h-1 bg-brand-orange mx-auto my-6"></div>
        <p className="max-w-3xl mx-auto text-gray-300 text-lg">
          VyomGarud is dedicated to developing the world's most reliable and advanced UAV systems. Our mission is to empower defense, security, and enterprise sectors with unparalleled aerial data and operational capabilities, ensuring mission success in any scenario.
        </p>
      </div>
    </section>
  );
};
