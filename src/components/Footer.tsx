import React from 'react';
import { FaInstagram, FaTiktok, FaWhatsapp, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';
import { siteMetadata } from '@/utils/metadata';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-[#0a0a0a] pt-20 pb-8 border-t-[8px] border-[#E8740C] relative overflow-hidden">
      {/* Decorative noise/texture could go here */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#E8740C] rounded-full blur-[150px] opacity-10 pointer-events-none"></div>
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-16">
          
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h3 className="text-4xl font-black text-white tracking-tighter mb-6">
              LA <span className="text-[#E8740C]">FINCA</span>
            </h3>
            <p className="text-gray-400 text-lg mb-8 max-w-sm leading-relaxed">
              La sazón que buscas. Platos a la carta, almuerzo ejecutivo y menú variado todos los días en Cali. Auténtico sabor de campo.
            </p>
            <div className="flex gap-5">
              <a href={siteMetadata.whatsapp} target="_blank" rel="noreferrer" className="bg-[#1f1f1f] text-white p-4 rounded-full text-xl hover:bg-[#E8740C] hover:scale-110 hover:-translate-y-1 transition-all duration-300 shadow-lg">
                <FaWhatsapp />
              </a>
              <a href={`https://instagram.com/${siteMetadata.instagram.replace('@','')}`} target="_blank" rel="noreferrer" className="bg-[#1f1f1f] text-white p-4 rounded-full text-xl hover:bg-[#E8740C] hover:scale-110 hover:-translate-y-1 transition-all duration-300 shadow-lg">
                <FaInstagram />
              </a>
              <a href="https://tiktok.com/@lafincarestaurante" target="_blank" rel="noreferrer" className="bg-[#1f1f1f] text-white p-4 rounded-full text-xl hover:bg-[#E8740C] hover:scale-110 hover:-translate-y-1 transition-all duration-300 shadow-lg">
                <FaTiktok />
              </a>
            </div>
          </div>

          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h4 className="text-xl font-bold text-white mb-8 uppercase tracking-widest">Contáctanos</h4>
            <div className="space-y-6 text-gray-400">
              <p className="flex items-center justify-center md:justify-start gap-4">
                <FaMapMarkerAlt className="text-[#E8740C] text-xl" />
                <span className="text-lg">{siteMetadata.address}, {siteMetadata.city}</span>
              </p>
              <p className="flex items-center justify-center md:justify-start gap-4">
                <FaPhoneAlt className="text-[#E8740C] text-xl" />
                <span className="text-lg">602 312 8186 <br className="md:hidden" /> <span className="hidden md:inline">|</span> 602 401 2340</span>
              </p>
              <p className="flex items-center justify-center md:justify-start gap-4">
                <FaWhatsapp className="text-[#E8740C] text-xl" />
                <span className="text-lg">302 402 9500</span>
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h4 className="text-xl font-bold text-white mb-8 uppercase tracking-widest">Horario</h4>
            <div className="space-y-3 text-gray-400 bg-[#151515] p-6 rounded-2xl border border-gray-800 w-full max-w-sm">
              <div className="flex justify-between items-center border-b border-gray-800 pb-3">
                <span>Lunes a Viernes</span>
                <span className="text-white font-bold">11:30 AM - 9:30 PM</span>
              </div>
              <div className="flex justify-between items-center pt-3">
                <span>Sáb. y Dom.</span>
                <span className="text-white font-bold">11:30 AM - 10:00 PM</span>
              </div>
            </div>
          </div>

        </div>

        <div className="pt-8 border-t border-gray-800/60 text-center flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm font-medium tracking-wide">
            &copy; {new Date().getFullYear()} {siteMetadata.title}. Todos los derechos reservados.
          </p>
          <div className="flex gap-4 text-sm text-gray-600">
            <a href="#" className="hover:text-white transition-colors">Términos</a>
            <a href="#" className="hover:text-white transition-colors">Privacidad</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
