import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import { siteMetadata } from '@/utils/metadata';
import Button from './Button';

interface MenuCardProps {
  title: string;
  description?: string;
  price: string;
  imageSrc: string;
}

export const MenuCard: React.FC<MenuCardProps> = ({ title, description, price, imageSrc }) => {
  const message = `¡Hola! Me antojé de ${title}. ¿Me ayudas con un pedido?`;
  const wpUrl = `${siteMetadata.whatsapp}?text=${encodeURIComponent(message)}`;

  return (
    <motion.article 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-white border border-gray-100 shadow-lg rounded-2xl overflow-hidden flex flex-col group hover:border-primary hover:shadow-2xl transition-all duration-300"
    >
      <div className="relative w-full h-48 sm:h-56 bg-gray-50 overflow-hidden flex items-center justify-center">
        <motion.div
           whileHover={{ scale: 1.1 }}
           transition={{ type: "spring", stiffness: 300 }}
           className="w-full h-full relative"
        >
          <div className="absolute inset-0 flex items-center justify-center text-gray-400 bg-gray-200 z-0">
             <span className="text-xs uppercase tracking-widest">[Imagen]</span>
          </div>
          <Image 
            src={imageSrc}
            alt={title}
            fill
            unoptimized
            className="object-cover relative z-10"
          />
        </motion.div>
      </div>
      
      <div className="p-5 sm:p-6 flex flex-col flex-grow bg-white">
        <h3 className="text-xl font-bold text-gray-900 mb-2 leading-tight">
          {title}
        </h3>
        {description && (
          <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed">
            {description}
          </p>
        )}
        
        <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-100">
          <span className="text-2xl font-black text-primary">
            {price}
          </span>
          <a href={wpUrl} target="_blank" rel="noopener noreferrer">
            <Button variant="primary" size="sm" className="px-4 gap-2">
              <FaWhatsapp className="text-xl" />
              <span>Pedir</span>
            </Button>
          </a>
        </div>
      </div>
    </motion.article>
  );
};

export default MenuCard;
