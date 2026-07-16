"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';

export const HeroSection: React.FC = () => {
  const backgrounds = [
    '/imagenes/hero.jpeg',
    '/imagenes/hero2.jpeg'
  ];

  const [bgIndex, setBgIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setBgIndex(prev => (prev === 0 ? 1 : 0));
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="inicio" className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Images Slideshow (Cross-fade) */}
      {backgrounds.map((bg, idx) => (
        <motion.div
          key={bg}
          initial={{ opacity: idx === 0 ? 1 : 0 }}
          animate={{ opacity: bgIndex === idx ? 1 : 0 }}
          transition={{ duration: 1.8, ease: "easeInOut" }}
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${bg})` }}
        />
      ))}

      {/* Dark Gradient Overlay */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/75 via-black/55 to-black/85" />

      <div className="container relative z-20 mx-auto px-4 md:px-6 flex flex-col items-center justify-center h-full text-center mt-20">

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl w-full flex flex-col items-center"
        >
          {/* Title: La Sazón Tradicional */}
          <motion.h1
            initial={{ opacity: 0, y: -25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black text-white drop-shadow-2xl mb-8 tracking-tight whitespace-nowrap w-full text-center"
          >
            La Sazón <span className="text-orange-500">Tradicional</span>
          </motion.h1>

          {/* Container with Recurso 2 Background & Dropping Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
            className="relative w-[95%] max-w-[520px] aspect-[2.3/1] flex items-center justify-center p-6 mx-auto mb-10 overflow-visible bg-contain bg-center bg-no-repeat"
            style={{ backgroundImage: "url('/imagenes/Recurso 2.png')" }}
          >
            {/* Hanging Logo of La Finca with drop & swing animation */}
            <motion.div
              initial={{ opacity: 0, y: -450, rotate: -18 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{
                y: {
                  type: "spring",
                  stiffness: 85,
                  damping: 10,
                  mass: 1.3,
                  delay: 0.7
                },
                rotate: {
                  type: "spring",
                  stiffness: 55,
                  damping: 8,
                  mass: 1.4,
                  delay: 0.9
                },
                opacity: {
                  duration: 0.4,
                  delay: 0.6
                }
              }}
              className="relative z-10 max-w-[340px] sm:max-w-[400px] w-full flex justify-center -mt-6 sm:-mt-8"
            >
              <img
                src="/imagenes/logo.png"
                alt="La Finca Choclos y Asados"
                className="w-[85%] sm:w-[90%] object-contain select-none pointer-events-none drop-shadow-md"
              />
            </motion.div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="text-white/95 text-lg sm:text-xl md:text-3xl font-semibold mb-10 drop-shadow-lg tracking-wide"
          >
            Cocina Tradicional Colombiana
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <a href="#menu" className="w-full sm:w-auto">
              <Button variant="secondary" size="lg" className="w-full sm:w-auto shadow-xl hover:scale-105 transition-transform">
                Ver Menú
              </Button>
            </a>
            <a href="#domicilios" className="w-full sm:w-auto">
              <Button variant="primary" size="lg" className="w-full sm:w-auto shadow-xl hover:scale-105 transition-transform bg-orange-600 hover:bg-orange-700 text-white border-none">
                Pedir Domicilio
              </Button>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
