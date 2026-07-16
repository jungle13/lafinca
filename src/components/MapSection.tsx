"use client";

import React from 'react';
import { siteMetadata } from '@/utils/metadata';
import { FaMapMarkerAlt, FaClock, FaPhoneAlt } from 'react-icons/fa';
import Button from '@/components/ui/Button';

export const MapSection: React.FC = () => {
  return (
    <section id="ubicacion" className="py-24 bg-slate-50 border-t border-slate-200">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-12 items-center">

          <div className="w-full lg:w-1/2">
            <h2 className="text-4xl md:text-6xl font-black text-gray-900 mb-8 uppercase tracking-tight">
              Visítanos en <br />
              <span className="text-[#E8740C]">La Finca</span>
            </h2>

            <div className="space-y-8 mb-10">
              <div className="flex items-start gap-5 group">
                <div className="bg-[#E8740C]/10 p-4 rounded-2xl text-[#E8740C] mt-1 shadow-sm border border-[#E8740C]/20 transition-colors group-hover:bg-[#E8740C] group-hover:text-white">
                  <FaMapMarkerAlt className="text-2xl" />
                </div>
                <div>
                  <h4 className="text-gray-900 font-bold text-xl mb-1">Dirección</h4>
                  <p className="text-gray-600 text-lg">{siteMetadata.address}, {siteMetadata.city}</p>
                </div>
              </div>

              <div className="flex items-start gap-5 group">
                <div className="bg-[#E8740C]/10 p-4 rounded-2xl text-[#E8740C] mt-1 shadow-sm border border-[#E8740C]/20 transition-colors group-hover:bg-[#E8740C] group-hover:text-white">
                  <FaPhoneAlt className="text-2xl" />
                </div>
                <div>
                  <h4 className="text-gray-900 font-bold text-xl mb-1">Teléfonos</h4>
                  <p className="text-gray-600 text-lg">
                    <a href="tel:6023128186" className="hover:text-[#E8740C] transition-colors">602 312 8186</a> <br />
                    <a href="tel:6024012340" className="hover:text-[#E8740C] transition-colors">602 401 2340</a> <br />
                    <a href="tel:+573024029500" className="hover:text-[#E8740C] transition-colors">302 402 9500</a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-5 group">
                <div className="bg-[#E8740C]/10 p-4 rounded-2xl text-[#E8740C] mt-1 shadow-sm border border-[#E8740C]/20 transition-colors group-hover:bg-[#E8740C] group-hover:text-white">
                  <FaClock className="text-2xl" />
                </div>
                <div>
                  <h4 className="text-gray-900 font-bold text-xl mb-1">Horario</h4>
                  <p className="text-gray-600 text-lg">Lunes a Domingo<br />11:30 AM - 10:00 PM</p>
                </div>
              </div>
            </div>

            <a href={siteMetadata.whatsapp} target="_blank" rel="noreferrer">
              <Button variant="primary" size="lg" className="w-full sm:w-auto bg-[#E8740C] hover:bg-[#C95F06] text-white shadow-lg text-lg px-8 py-4 rounded-full">
                Contactar Ahora
              </Button>
            </a>
          </div>

          <div className="w-full lg:w-1/2 h-[450px] md:h-[550px] rounded-[2.5rem] overflow-hidden shadow-2xl relative border-8 border-white group">
            <div className="absolute inset-0 bg-[#E8740C]/10 pointer-events-none z-10 group-hover:opacity-0 transition-opacity duration-500"></div>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3982.8287558346537!2d-76.54067272418685!3d3.3919508516103916!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e30a15b277334db%3A0xb0448a3ef5efc57a!2sChoclos%20y%20Asados%20La%20Finca!5e0!3m2!1ses-419!2sco!4v1783690895076!5m2!1ses-419!2sco"
              width="100%"
              height="100%"
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 grayscale-[20%] contrast-125 transition-all duration-500 group-hover:grayscale-0"
            ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
};

export default MapSection;
