import React from 'react';

export const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative h-screen flex items-center justify-center text-center bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1518937089485-617633542918?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')" }}>
      <div className="absolute inset-0 bg-brand-charcoal opacity-70"></div>
      <div className="relative z-10 px-6 animate-fade-in-up">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter uppercase">
          JUST CONTROL
          <br />
          <span className="text-brand-orange">THE SKY</span>
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-gray-300">
          when power meets precision
        </p>
        <div className="mt-8">
          <a href="#capabilities" className="bg-brand-orange text-white font-bold px-8 py-4 rounded-md hover:bg-opacity-90 transition-all text-lg">
            Explore Us
          </a>
        </div>
      </div>
    </section>
  );
};
