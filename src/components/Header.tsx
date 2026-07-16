"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes } from 'react-icons/fa';
import Button from '@/components/ui/Button';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Menú', href: '#menu' },
    { name: 'Domicilios', href: '#domicilios' },
    { name: 'Ubicación', href: '#ubicacion' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
        {/* Lado Izquierdo: Logo */}
        <motion.a 
          href="#inicio"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center"
        >
          <img src="/imagenes/logo.png" alt="La Finca Logo" className="h-12 md:h-16 object-contain" />
        </motion.a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8 items-center">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`font-semibold tracking-wide text-sm transition-colors ${isScrolled ? 'text-gray-800 hover:text-orange-600' : 'text-white hover:text-orange-200'}`}
            >
              {link.name}
            </motion.a>
          ))}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
          >
            <Button variant={isScrolled ? "primary" : "secondary"}>
              Pedir Domicilio
            </Button>
          </motion.div>
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className={`md:hidden text-2xl focus:outline-none ${isScrolled ? 'text-gray-900' : 'text-white'}`}
          onClick={() => setMobileMenuOpen(true)}
        >
          <FaBars />
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween' }}
            className="fixed inset-0 bg-white z-50 flex flex-col p-6 shadow-2xl"
          >
            <div className="flex justify-between items-center mb-12">
              <img src="/imagenes/logo.png" alt="La Finca Logo" className="h-12 object-contain filter drop-shadow-md" />
              <button 
                onClick={() => setMobileMenuOpen(false)}
                className="text-gray-900 text-3xl"
              >
                <FaTimes />
              </button>
            </div>
            
            <nav className="flex flex-col gap-6 text-center mt-4">
              {navLinks.map(link => (
                <a 
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-2xl font-bold text-gray-800 hover:text-orange-600 transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="mt-8">
                <Button variant="primary" className="w-full text-lg py-4">
                  Pedir Domicilio
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
