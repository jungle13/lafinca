"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MenuCard from "@/components/ui/MenuCard";

const categories = [
  "Desayunos",
  "Carnes a la Parrilla",
  "Pescados",
  "Bandeja Paisa y Especiales",
  "Choclos y Acompañantes",
  "Bebidas",
];

const menuData = {
  "Desayunos": [
    { title: "Calentado Sencillo", description: "Huevo al gusto, arepa pequeña sin sal, maduro, café", price: "$12.000", imageSrc: "/imagenes/calentado-casero.jpeg" },
    { title: "Calentado Chorizo", description: "Arepa pequeña sin sal, maduro, café o chocolate", price: "$15.000", imageSrc: "/imagenes/calentado-casero.jpeg" },
    { title: "Calentado Carne", description: "Arepa pequeña sin sal, maduro, café o chocolate", price: "$16.000", imageSrc: "/imagenes/calentado-carne.jpeg" },
    { title: "Calentado Chicharrón", description: "Arepa pequeña sin sal, maduro, café o chocolate", price: "$26.000", imageSrc: "/imagenes/calentado-casero.jpeg" },
    { title: "Pericos Solos", description: "Huevos con tomate y cebolla, café", price: "$8.000", imageSrc: "/imagenes/restaurante-dia.jpeg" },
    { title: "Pericos con Arroz", description: "Arepa pequeña sin sal, maduro, café", price: "$10.000", imageSrc: "/imagenes/restaurante-dia.jpeg" },
    { title: "Pericos con Arepa", description: "Arepa grande y café", price: "$8.000", imageSrc: "/imagenes/restaurante-dia.jpeg" },
    { title: "Cacerola con Arepa", description: "Dos huevos con arepa pequeña sin sal, café", price: "$5.000", imageSrc: "/imagenes/restaurante-dia.jpeg" },
    { title: "Cacerola con Arroz", description: "Dos huevos con café", price: "$10.000", imageSrc: "/imagenes/restaurante-dia.jpeg" },
  ],
  "Carnes a la Parrilla": [
    { title: "Churrasco (350g)", description: "Incluye papa salada, arepa, maduro y ensalada", price: "$38.000", imageSrc: "/imagenes/churrasco.jpeg" },
    { title: "Sobrebarriga a la Plancha", description: "Incluye papa salada, arepa, maduro y ensalada", price: "$35.000", imageSrc: "/imagenes/carne-ambiente.jpeg" },
    { title: "Punta de Anca (350g)", description: "Incluye papa salada, arepa, maduro y ensalada", price: "$42.000", imageSrc: "/imagenes/churrasco.jpeg" },
    { title: "Lomo de Cerdo", description: "Incluye papa salada, arepa, maduro y ensalada", price: "$30.000", imageSrc: "/imagenes/lomo-cerdo.jpeg" },
    { title: "Costilla de Cerdo", description: "Incluye papa salada, arepa, maduro y ensalada", price: "$35.000", imageSrc: "/imagenes/costilla-cerdo.jpeg" },
    { title: "Chuleta de Cerdo", description: "Incluye papa salada, arepa, maduro y ensalada", price: "$28.000", imageSrc: "/imagenes/chuleta-papas.jpeg" },
    { title: "Pechuga a la Plancha", description: "Incluye papa salada, arepa, maduro y ensalada", price: "$25.000", imageSrc: "/imagenes/pechuga-plancha.jpeg" },
  ],
  "Pescados": [
    { title: "Mojarra Frita", description: "Acompañada de patacón", price: "$30.000", imageSrc: "/imagenes/mojarra-frita.jpeg" },
    { title: "Mojarra al Ajillo", description: "Exquisita salsa al ajillo", price: "$35.000", imageSrc: "/imagenes/pescado-salsa.jpeg" },
    { title: "Trucha al Ajillo", description: "Fresca con salsa de ajo", price: "$32.000", imageSrc: "/imagenes/trucha.jpeg" },
    { title: "Trucha a la Plancha", description: "Clásica y saludable", price: "$30.000", imageSrc: "/imagenes/trucha.jpeg" },
    { title: "Bagre en Salsa", description: "Deliciosa salsa criolla", price: "$35.000", imageSrc: "/imagenes/bagre-salsa.jpeg" },
    { title: "Cazuela de Mariscos", description: "Elaborada con frutos del mar", price: "$35.000", imageSrc: "/imagenes/cazuela-mariscos.jpeg" },
    { title: "Camarones Apanados", description: "Crujientes y deliciosos", price: "$35.000", imageSrc: "/imagenes/camarones-apanados.jpeg" },
    { title: "Filete de Pescado", description: "Suave y jugoso", price: "$28.000", imageSrc: "/imagenes/pescado-salsa.jpeg" },
  ],
  "Bandeja Paisa y Especiales": [
    { title: "Bandeja Paisa Completa", description: "Frijol, arroz, carne molida, chicharrón, huevo, chorizo, maduro, arepa", price: "$28.000", imageSrc: "/imagenes/bandeja-paisa.jpeg" },
    { title: "Bandeja Mixta (Res + Cerdo)", description: "Para los más carnívoros", price: "$35.000", imageSrc: "/imagenes/bandeja-paisa-sarten.jpeg" },
    { title: "Picada Familiar (para 4)", description: "Variedad de carnes y acompañantes", price: "$80.000", imageSrc: "/imagenes/carne-ambiente.jpeg" },
  ],
  "Choclos y Acompañantes": [
    { title: "Choclo con Queso", description: "Dulce choclo con queso derretido", price: "$8.000", imageSrc: "/imagenes/restaurante-interior.jpeg" },
    { title: "Tamal Valluno", description: "Tradición y sabor", price: "$10.000", imageSrc: "/imagenes/tamal-valluno.jpeg" },
    { title: "Empanadas (x5)", description: "Crujientes con ají", price: "$10.000", imageSrc: "/imagenes/restaurante-dia.jpeg" },
    { title: "Arroz con Pollo", description: "Clásico plato familiar", price: "$18.000", imageSrc: "/imagenes/arroz-pollo.jpeg" },
    { title: "Arroz Paisa", description: "Arroz con chicharrón y chorizo", price: "$15.000", imageSrc: "/imagenes/arroz-pollo.jpeg" },
    { title: "Chorizos Asados", description: "Porción de chorizos parrilleros", price: "$12.000", imageSrc: "/imagenes/chorizos.jpeg" },
  ],
  "Bebidas": [
    { title: "Jugos Naturales", description: "Variedad de frutas frescas", price: "$5.000", imageSrc: "/imagenes/restaurante-interior.jpeg" },
    { title: "Limonada Natural", description: "Refrescante", price: "$5.000", imageSrc: "/imagenes/restaurante-interior.jpeg" },
    { title: "Limonada de Coco", description: "Cremosa y dulce", price: "$8.000", imageSrc: "/imagenes/restaurante-interior.jpeg" },
    { title: "Café / Chocolate", description: "Bebida caliente", price: "$3.000", imageSrc: "/imagenes/restaurante-interior.jpeg" },
  ],
};

export default function MenuSection() {
  const [activeTab, setActiveTab] = useState(categories[0]);

  return (
    <section id="menu" className="py-20 bg-[var(--background)]">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold font-display text-[var(--color-primary-darker)] mb-4">
            Nuestro Menú
          </h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Descubre la verdadera sazón colombiana con nuestros platos preparados con amor y tradición.
          </p>
        </div>

        {/* Categories Tabs */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${
                activeTab === cat
                  ? "bg-[var(--color-primary)] text-white shadow-md transform scale-105"
                  : "bg-white text-gray-700 hover:bg-orange-50 hover:text-[var(--color-primary)] shadow-sm"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Items Grid */}
        <div className="min-h-[600px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {menuData[activeTab as keyof typeof menuData].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                >
                  <MenuCard {...item} />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Download PDF Button */}
        <div className="mt-16 flex justify-center">
          <a
            href="/MENU LA FINCA.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-full shadow-lg transition-transform hover:scale-105"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Descargar Menú en PDF
          </a>
        </div>
      </div>
    </section>
  );
}
