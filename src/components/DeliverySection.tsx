import React from 'react';
import Button from '@/components/ui/Button';
import { siteMetadata } from '@/utils/metadata';
import { FaMotorcycle } from 'react-icons/fa';

export const DeliverySection: React.FC = () => {
  return (
    <section className="relative py-24 bg-gradient-to-br from-[#E8740C] to-[#C95F06] overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_transparent_0%,_#000000_100%)] pointer-events-none"></div>
      
      <div className="container mx-auto px-4 relative z-10 text-center">
        <div className="inline-flex items-center justify-center bg-white/20 p-4 rounded-full text-white mb-6 backdrop-blur-sm shadow-xl">
          <FaMotorcycle className="text-5xl" />
        </div>
        <h2 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tight mb-6 drop-shadow-lg">
          Pide a Domicilio
        </h2>
        <p className="text-xl md:text-3xl text-white font-medium mb-10 max-w-2xl mx-auto drop-shadow-md">
          Llevamos la sazón a tu casa
        </p>
        
        <a href={siteMetadata.whatsapp} target="_blank" rel="noreferrer" className="inline-block transition-transform hover:scale-105">
          <Button variant="primary" size="lg" className="bg-white !text-[#E8740C] hover:bg-gray-100 shadow-2xl text-xl px-12 py-6 rounded-full font-black uppercase tracking-wider">
            Pedir por WhatsApp
          </Button>
        </a>
      </div>
    </section>
  );
};

export default DeliverySection;
