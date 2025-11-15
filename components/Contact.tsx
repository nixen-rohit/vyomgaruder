import React from 'react';
import { TwitterIcon, LinkedinIcon, GithubIcon } from './icons/FeatureIcons';

export const Contact: React.FC = () => {
  return (
    <footer id="contact" className="bg-brand-dark border-t border-gray-800">
      <div className="container mx-auto px-6 py-16 text-center animate-on-scroll">
        <h2 className="text-3xl md:text-4xl font-bold">
          Start the Conversation
        </h2>
        <p className="text-gray-400 mt-4 max-w-xl mx-auto">
          Have a project in mind or need to learn more about our capabilities? Our team is ready to assist you.
        </p>
        <div className="mt-8">
          <a
            href="mailto:contact@vyomgarud.com"
            className="inline-block bg-brand-orange text-white font-semibold px-8 py-3 rounded-md hover:bg-opacity-90 transition-all text-lg"
          >
            contact@vyomgarud.com
          </a>
        </div>
      </div>

      <div className="border-t border-gray-800">
        <div className="container mx-auto px-6 py-8">
          <div className="md:flex md:justify-between items-center text-center md:text-left">
            <div className="mb-6 md:mb-0">
              <a href="#hero" className="text-xl font-bold tracking-wider text-white">
                VYOM<span className="text-brand-orange">GARUD</span>
              </a>
              <div className="flex justify-center md:justify-start space-x-4 mt-4">
                <a href="#" aria-label="Twitter" className="text-gray-400 hover:text-white transition-colors">
                  <TwitterIcon />
                </a>
                <a href="#" aria-label="LinkedIn" className="text-gray-400 hover:text-white transition-colors">
                  <LinkedinIcon />
                </a>
                <a href="#" aria-label="GitHub" className="text-gray-400 hover:text-white transition-colors">
                  <GithubIcon />
                </a>
              </div>
            </div>
            <div className="text-gray-300 space-x-6">
              <a href="#about" className="hover:text-white transition-colors">About</a>
              <a href="#capabilities" className="hover:text-white transition-colors">Capabilities</a>
              <a href="#highlights" className="hover:text-white transition-colors">Highlights</a>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-black py-4">
        <div className="container mx-auto px-6 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} VyomGarud. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};