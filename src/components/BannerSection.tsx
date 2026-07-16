"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronLeft, FaChevronRight, FaWhatsapp, FaArrowRight } from 'react-icons/fa';
import { siteMetadata } from '@/utils/metadata';

interface Slide {
  id: number;
  image?: string;
  gradient?: string;
  tag: string;
  title: string;
  desc: string;
  link: string;
  btnText: string;
  isWhatsApp?: boolean;
}

export const BannerSection: React.FC = () => {
  const slides: Slide[] = [
    {
      id: 1,
      image: '/imagenes/costilla-cerdo.jpeg',
      tag: 'ESPECIALIDAD DE LA CASA',
      title: 'Costillas Ahumadas a la Parrilla',
      desc: 'Bañadas en nuestra salsa artesanal, acompañadas de arepa y choclo tierno.',
      link: '#menu',
      btnText: 'Ver Menú'
    },
    {
      id: 2,
      gradient: 'linear-gradient(135deg, #E8740C 0%, #A04A00 50%, #5E2600 100%)',
      tag: 'DOMICILIOS ACTIVOS',
      title: '¡Llevamos el sabor hasta tu mesa!',
      desc: 'Haz tu pedido por WhatsApp y recibe tus asados favoritos calientes y listos para disfrutar.',
      link: siteMetadata?.whatsapp || '#domicilios',
      btnText: 'Pedir por WhatsApp',
      isWhatsApp: true
    },
    {
      id: 3,
      image: '/imagenes/churrasco.jpeg',
      tag: 'RECOMENDADO DEL CHEF',
      title: 'Churrasco Súper Tierno',
      desc: 'Corte premium asado al carbón en su término ideal, acompañado de papas fritas y ensalada fresca.',
      link: '#menu',
      btnText: 'Conoce el Menú'
    }
  ];

  const [current, setCurrent] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [isHovered, slides.length]);

  const handlePrev = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  return (
    <section 
      className="relative w-full overflow-hidden bg-gray-900 border-y border-orange-600/10"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Container wrapper for shorter vertical height */}
      <div className="relative w-full h-[180px] sm:h-[240px] md:h-[280px]">
        
        {/* Banner slides wrapper */}
        <div className="absolute inset-0">
          <AnimatePresence mode="wait">
            {slides.map((slide, idx) => (
              idx === current && (
                <motion.div
                  key={slide.id}
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.8, ease: 'easeInOut' }}
                  className="absolute inset-0 w-full h-full flex items-center justify-between z-0"
                >
                  {/* Background handling */}
                  {slide.image ? (
                    <>
                      <div 
                        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                        style={{ backgroundImage: `url(${slide.image})` }}
                      />
                      {/* Dark overlay for contrast */}
                      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/75 to-transparent z-10" />
                    </>
                  ) : (
                    <div 
                      className="absolute inset-0 z-0"
                      style={{ background: slide.gradient }}
                    />
                  )}

                  {/* Content Container */}
                  <div className="container mx-auto px-6 sm:px-12 md:px-20 relative z-20 flex flex-col justify-center h-full w-full max-w-7xl">
                    <div className="max-w-2xl text-left">
                      {/* Tag/Badge */}
                      <span className="inline-block bg-orange-600 text-white font-bold text-[10px] sm:text-xs px-2 py-0.5 sm:py-1 rounded-md mb-2 sm:mb-3 uppercase tracking-widest shadow-md">
                        {slide.tag}
                      </span>
                      
                      {/* Title */}
                      <h3 className="text-xl sm:text-3xl md:text-4xl font-extrabold text-white drop-shadow-md leading-tight mb-1 sm:mb-2 uppercase tracking-wide">
                        {slide.title}
                      </h3>
                      
                      {/* Description */}
                      <p className="text-xs sm:text-sm md:text-base text-gray-200 line-clamp-2 max-w-xl mb-3 sm:mb-5 font-medium leading-relaxed drop-shadow-sm">
                        {slide.desc}
                      </p>
                      
                      {/* Call To Action Button */}
                      <a 
                        href={slide.link} 
                        target={slide.isWhatsApp ? "_blank" : undefined}
                        rel={slide.isWhatsApp ? "noreferrer" : undefined}
                        className="inline-flex items-center gap-2 bg-white text-orange-600 hover:bg-orange-50 transition-colors font-black text-xs sm:text-sm px-4 sm:px-6 py-2 sm:py-3 rounded-full shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transform duration-200"
                      >
                        {slide.isWhatsApp ? (
                          <>
                            <FaWhatsapp className="text-sm sm:text-base text-green-500" />
                            <span>{slide.btnText}</span>
                          </>
                        ) : (
                          <>
                            <span>{slide.btnText}</span>
                            <FaArrowRight className="text-[10px] sm:text-xs" />
                          </>
                        )}
                      </a>
                    </div>
                  </div>
                </motion.div>
              )
            ))}
          </AnimatePresence>
        </div>

        {/* Carousel Arrow Controls */}
        <button 
          onClick={handlePrev}
          className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 p-2 sm:p-3 rounded-full bg-black/30 hover:bg-black/50 text-white hover:text-orange-400 transition-all shadow-md focus:outline-none cursor-pointer"
          aria-label="Anterior"
        >
          <FaChevronLeft className="text-xs sm:text-lg" />
        </button>
        <button 
          onClick={handleNext}
          className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 p-2 sm:p-3 rounded-full bg-black/30 hover:bg-black/50 text-white hover:text-orange-400 transition-all shadow-md focus:outline-none cursor-pointer"
          aria-label="Siguiente"
        >
          <FaChevronRight className="text-xs sm:text-lg" />
        </button>

        {/* Slide Indicator Dots */}
        <div className="absolute bottom-2 sm:bottom-4 left-1/2 -translate-x-1/2 z-30 flex gap-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full transition-all duration-300 focus:outline-none cursor-pointer ${current === idx ? 'bg-orange-500 w-5 sm:w-6' : 'bg-white/40 hover:bg-white/70'}`}
              aria-label={`Ir a slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BannerSection;
