
import React from 'react';
import { COMPANY_NAME } from '../constants';

const Hero: React.FC = () => {
  return (
    <section 
      id="home" 
      className="relative bg-blue-600 text-white py-24 sm:py-32"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 82, 204, 0.8), rgba(0, 82, 204, 0.8)), url('https://picsum.photos/1920/1080?grayscale&blur=2')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="container mx-auto px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4 drop-shadow-lg">
          {COMPANY_NAME}
        </h1>
        <p className="text-lg md:text-2xl font-light drop-shadow-md">
          1 Break = PKR 10 — Simple, Transparent, Reliable
        </p>
      </div>
    </section>
  );
};

export default Hero;
