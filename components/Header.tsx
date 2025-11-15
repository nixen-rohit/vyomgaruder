import React, { useState, useEffect } from 'react';

const MenuIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
  </svg>
);

const CloseIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
  </svg>
);


export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isMenuOpen]);

  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled || isMenuOpen ? 'bg-brand-charcoal/80 backdrop-blur-lg border-b border-gray-800' : 'bg-transparent'}`}>
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <a href="#hero" className="text-xl font-bold tracking-wider" onClick={handleLinkClick}>
            VYOM<span className="text-brand-orange">GARUD</span>
          </a>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#about" className="text-gray-300 hover:text-white transition-colors">About</a>
            <a href="#capabilities" className="text-gray-300 hover:text-white transition-colors">Capabilities</a>
            <a href="#highlights" className="text-gray-300 hover:text-white transition-colors">Highlights</a>
          </nav>
          <a href="#contact" className="hidden md:inline-block bg-brand-orange text-white font-semibold px-5 py-2 rounded-md hover:bg-opacity-90 transition-all">
            Contact Us
          </a>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white focus:outline-none"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-brand-charcoal transform transition-transform duration-300 ease-in-out md:hidden ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full">
          <nav className="flex flex-col items-center space-y-8 text-2xl">
            <a href="#about" className="text-gray-300 hover:text-white transition-colors" onClick={handleLinkClick}>About</a>
            <a href="#capabilities" className="text-gray-300 hover:text-white transition-colors" onClick={handleLinkClick}>Capabilities</a>
            <a href="#highlights" className="text-gray-300 hover:text-white transition-colors" onClick={handleLinkClick}>Highlights</a>
          </nav>
          <a
            href="#contact"
            className="mt-12 bg-brand-orange text-white font-semibold px-8 py-3 rounded-md hover:bg-opacity-90 transition-all text-lg"
            onClick={handleLinkClick}
          >
            Contact Us
          </a>
        </div>
      </div>
    </>
  );
};