This file is a merged representation of the entire codebase, combined into a single document by Repomix.

# File Summary

## Purpose
This file contains a packed representation of the entire repository's contents.
It is designed to be easily consumable by AI systems for analysis, code review,
or other automated processes.

## File Format
The content is organized as follows:
1. This summary section
2. Repository information
3. Directory structure
4. Repository files (if enabled)
5. Multiple file entries, each consisting of:
  a. A header with the file path (## File: path/to/file)
  b. The full contents of the file in a code block

## Usage Guidelines
- This file should be treated as read-only. Any changes should be made to the
  original repository files, not this packed version.
- When processing this file, use the file path to distinguish
  between different files in the repository.
- Be aware that this file may contain sensitive information. Handle it with
  the same level of security as you would the original repository.

## Notes
- Some files may have been excluded based on .gitignore rules and Repomix's configuration
- Binary files are not included in this packed representation. Please refer to the Repository Structure section for a complete list of file paths, including binary files
- Files matching patterns in .gitignore are excluded
- Files matching default ignore patterns are excluded
- Files are sorted by Git change count (files with more changes are at the bottom)

# Directory Structure
```
.gitignore
copy_images.ps1
eslint.config.mjs
FOTOS/empty-blackboard.jpg
FOTOS/WhatsApp Image 2026-06-23 at 1.39.55 PM.jpeg
FOTOS/WhatsApp Image 2026-06-28 at 3.35.38 PM (1).jpeg
FOTOS/WhatsApp Image 2026-06-28 at 3.35.38 PM.jpeg
FOTOS/WhatsApp Image 2026-06-28 at 3.35.39 PM.jpeg
FOTOS/WhatsApp Image 2026-06-28 at 3.35.40 PM (1).jpeg
FOTOS/WhatsApp Image 2026-06-28 at 3.35.40 PM.jpeg
FOTOS/WhatsApp Image 2026-06-28 at 3.56.05 PM.jpeg
FOTOS/WhatsApp Image 2026-07-04 at 1.27.58 PM (1).jpeg
FOTOS/WhatsApp Image 2026-07-04 at 1.27.58 PM.jpeg
FOTOS/WhatsApp Image 2026-07-07 at 10.07.15 AM.jpeg
FOTOS/WhatsApp Image 2026-07-07 at 10.29.06 AM.jpeg
FOTOS/WhatsApp Image 2026-07-07 at 10.29.07 AM (1).jpeg
FOTOS/WhatsApp Image 2026-07-07 at 10.29.07 AM.jpeg
FOTOS/WhatsApp Image 2026-07-07 at 10.29.08 AM (1).jpeg
FOTOS/WhatsApp Image 2026-07-07 at 10.29.08 AM.jpeg
FOTOS/WhatsApp Image 2026-07-07 at 10.46.15 AM.jpeg
FOTOS/WhatsApp Image 2026-07-07 at 11.07.37 AM.jpeg
FOTOS/WhatsApp Image 2026-07-07 at 11.09.01 AM.jpeg
FOTOS/WhatsApp Image 2026-07-07 at 11.10.59 AM.jpeg
FOTOS/WhatsApp Image 2026-07-07 at 8.40.14 AM.jpeg
FOTOS/WhatsApp Image 2026-07-07 at 8.40.15 AM (1).jpeg
FOTOS/WhatsApp Image 2026-07-07 at 8.40.15 AM (2).jpeg
FOTOS/WhatsApp Image 2026-07-07 at 8.40.15 AM (3).jpeg
FOTOS/WhatsApp Image 2026-07-07 at 8.40.15 AM (4).jpeg
FOTOS/WhatsApp Image 2026-07-07 at 8.40.15 AM (5).jpeg
FOTOS/WhatsApp Image 2026-07-07 at 8.40.15 AM (6).jpeg
FOTOS/WhatsApp Image 2026-07-07 at 8.40.15 AM.jpeg
FOTOS/WhatsApp Image 2026-07-07 at 8.40.16 AM (1).jpeg
FOTOS/WhatsApp Image 2026-07-07 at 8.40.16 AM (2).jpeg
FOTOS/WhatsApp Image 2026-07-07 at 8.40.16 AM (3).jpeg
FOTOS/WhatsApp Image 2026-07-07 at 8.40.16 AM.jpeg
hero 2.jpeg
hero.jpeg
Logo.png
MENU LA FINCA.pdf
next.config.ts
package.json
postcss.config.mjs
public/imagenes/arroz-pollo.jpeg
public/imagenes/bagre-salsa.jpeg
public/imagenes/bandeja-closeup.jpeg
public/imagenes/bandeja-paisa-sarten.jpeg
public/imagenes/bandeja-paisa.jpeg
public/imagenes/calentado-carne.jpeg
public/imagenes/calentado-casero.jpeg
public/imagenes/camarones-apanados.jpeg
public/imagenes/carne-ambiente.jpeg
public/imagenes/cazuela-mariscos.jpeg
public/imagenes/chorizos-parrilla.jpeg
public/imagenes/chorizos.jpeg
public/imagenes/chuleta-papas.jpeg
public/imagenes/churrasco.jpeg
public/imagenes/costilla-cerdo.jpeg
public/imagenes/hero.jpeg
public/imagenes/hero2.jpeg
public/imagenes/logo.png
public/imagenes/lomo-cerdo.jpeg
public/imagenes/milanesa-papas.jpeg
public/imagenes/mojarra-frita.jpeg
public/imagenes/pechuga-plancha.jpeg
public/imagenes/pescado-salsa.jpeg
public/imagenes/Recurso 2.png
public/imagenes/restaurante-dia.jpeg
public/imagenes/restaurante-interior.jpeg
public/imagenes/restaurante-noche.jpeg
public/imagenes/tamal-valluno.jpeg
public/imagenes/trucha.jpeg
repomix-output.xml
src/app/globals.css
src/app/layout.tsx
src/app/page.tsx
src/components/BannerSection.tsx
src/components/DeliverySection.tsx
src/components/Footer.tsx
src/components/Header.tsx
src/components/HeroSection.tsx
src/components/MapSection.tsx
src/components/MenuSection.tsx
src/components/ui/Button.tsx
src/components/ui/MenuCard.tsx
src/components/ui/WhatsAppFloating.tsx
src/utils/metadata.ts
tsconfig.json
```

# Files

## File: .gitignore
```
# dependencies
/node_modules
/.pnp
.pnp.js

# testing
/coverage

# next.js
/.next/
/out/

# production
/build

# misc
.DS_Store
*.pem

# debug
npm-debug.log*
yarn-debug.log*
yarn-error.log*
.pnpm-debug.log*

# env files
.env*.local

# typescript
*.tsbuildinfo
next-env.d.ts
```

## File: copy_images.ps1
```powershell
$files = @{
  "WhatsApp Image 2026-07-07 at 10.29.06 AM.jpeg" = "costilla-cerdo.jpeg"
  "WhatsApp Image 2026-07-07 at 10.29.07 AM (1).jpeg" = "churrasco.jpeg"
  "WhatsApp Image 2026-07-07 at 10.29.08 AM (1).jpeg" = "bandeja-paisa.jpeg"
  "WhatsApp Image 2026-07-07 at 10.29.08 AM.jpeg" = "calentado-carne.jpeg"
  "WhatsApp Image 2026-07-07 at 8.40.15 AM (1).jpeg" = "pechuga-plancha.jpeg"
  "WhatsApp Image 2026-07-07 at 8.40.15 AM.jpeg" = "cazuela-mariscos.jpeg"
  "WhatsApp Image 2026-07-07 at 8.40.15 AM (2).jpeg" = "chuleta-papas.jpeg"
  "WhatsApp Image 2026-07-07 at 8.40.15 AM (3).jpeg" = "carne-ambiente.jpeg"
  "WhatsApp Image 2026-07-07 at 8.40.15 AM (4).jpeg" = "trucha.jpeg"
  "WhatsApp Image 2026-07-07 at 8.40.15 AM (5).jpeg" = "pescado-salsa.jpeg"
  "WhatsApp Image 2026-07-07 at 8.40.15 AM (6).jpeg" = "mojarra-frita.jpeg"
  "WhatsApp Image 2026-07-07 at 8.40.16 AM.jpeg" = "lomo-cerdo.jpeg"
  "WhatsApp Image 2026-07-07 at 8.40.16 AM (1).jpeg" = "bagre-salsa.jpeg"
  "WhatsApp Image 2026-07-07 at 8.40.16 AM (2).jpeg" = "camarones-apanados.jpeg"
  "WhatsApp Image 2026-07-07 at 8.40.16 AM (3).jpeg" = "chorizos.jpeg"
  "WhatsApp Image 2026-07-07 at 11.07.37 AM.jpeg" = "arroz-pollo.jpeg"
  "WhatsApp Image 2026-07-07 at 11.09.01 AM.jpeg" = "calentado-casero.jpeg"
  "WhatsApp Image 2026-06-28 at 3.35.39 PM.jpeg" = "bandeja-paisa-sarten.jpeg"
  "WhatsApp Image 2026-06-28 at 3.56.05 PM.jpeg" = "tamal-valluno.jpeg"
  "WhatsApp Image 2026-06-23 at 1.39.55 PM.jpeg" = "restaurante-dia.jpeg"
  "WhatsApp Image 2026-07-04 at 1.27.58 PM (1).jpeg" = "bandeja-closeup.jpeg"
  "WhatsApp Image 2026-07-07 at 10.07.15 AM.jpeg" = "restaurante-interior.jpeg"
  "WhatsApp Image 2026-07-07 at 10.29.07 AM.jpeg" = "restaurante-noche.jpeg"
  "WhatsApp Image 2026-06-28 at 3.35.40 PM (1).jpeg" = "milanesa-papas.jpeg"
  "WhatsApp Image 2026-07-07 at 11.10.59 AM.jpeg" = "chorizos-parrilla.jpeg"
}

New-Item -ItemType Directory -Force -Path "public\imagenes"

Copy-Item "hero.jpeg" "public\imagenes\hero.jpeg" -ErrorAction SilentlyContinue
Copy-Item "Logo.png" "public\imagenes\logo.png" -ErrorAction SilentlyContinue

foreach ($key in $files.Keys) {
    $src = Join-Path "FOTOS" $key
    $dst = Join-Path "public\imagenes" $files[$key]
    if (Test-Path $src) {
        Copy-Item $src $dst
    }
}
Write-Host "Images copied successfully"
```

## File: eslint.config.mjs
```javascript
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
```

## File: next.config.ts
```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export', // <-- Añade esta línea
  images: {
    unoptimized: true
  }
};

export default nextConfig;
```

## File: package.json
```json
{
  "name": "la-finca-web",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev -H 0.0.0.0",
    "build": "next build",
    "start": "next start",
    "lint": "eslint"
  },
  "dependencies": {
    "framer-motion": "^12.38.0",
    "next": "16.2.4",
    "react": "19.2.4",
    "react-dom": "19.2.4",
    "react-icons": "^5.6.0"
  },
  "devDependencies": {
    "@tailwindcss/postcss": "^4",
    "@types/node": "^20",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "eslint": "^9",
    "eslint-config-next": "16.2.4",
    "tailwindcss": "^4",
    "typescript": "^5"
  }
}
```

## File: postcss.config.mjs
```javascript
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
```

## File: repomix-output.xml
```xml
This file is a merged representation of the entire codebase, combined into a single document by Repomix.

<file_summary>
This section contains a summary of this file.

<purpose>
This file contains a packed representation of the entire repository's contents.
It is designed to be easily consumable by AI systems for analysis, code review,
or other automated processes.
</purpose>

<file_format>
The content is organized as follows:
1. This summary section
2. Repository information
3. Directory structure
4. Repository files (if enabled)
5. Multiple file entries, each consisting of:
  - File path as an attribute
  - Full contents of the file
</file_format>

<usage_guidelines>
- This file should be treated as read-only. Any changes should be made to the
  original repository files, not this packed version.
- When processing this file, use the file path to distinguish
  between different files in the repository.
- Be aware that this file may contain sensitive information. Handle it with
  the same level of security as you would the original repository.
</usage_guidelines>

<notes>
- Some files may have been excluded based on .gitignore rules and Repomix's configuration
- Binary files are not included in this packed representation. Please refer to the Repository Structure section for a complete list of file paths, including binary files
- Files matching patterns in .gitignore are excluded
- Files matching default ignore patterns are excluded
- Files are sorted by Git change count (files with more changes are at the bottom)
</notes>

</file_summary>

<directory_structure>
FOTOS/
  empty-blackboard.jpg
  WhatsApp Image 2026-06-23 at 1.39.55 PM.jpeg
  WhatsApp Image 2026-06-28 at 3.35.38 PM (1).jpeg
  WhatsApp Image 2026-06-28 at 3.35.38 PM.jpeg
  WhatsApp Image 2026-06-28 at 3.35.39 PM.jpeg
  WhatsApp Image 2026-06-28 at 3.35.40 PM (1).jpeg
  WhatsApp Image 2026-06-28 at 3.35.40 PM.jpeg
  WhatsApp Image 2026-06-28 at 3.56.05 PM.jpeg
  WhatsApp Image 2026-07-04 at 1.27.58 PM (1).jpeg
  WhatsApp Image 2026-07-04 at 1.27.58 PM.jpeg
  WhatsApp Image 2026-07-07 at 10.07.15 AM.jpeg
  WhatsApp Image 2026-07-07 at 10.29.06 AM.jpeg
  WhatsApp Image 2026-07-07 at 10.29.07 AM (1).jpeg
  WhatsApp Image 2026-07-07 at 10.29.07 AM.jpeg
  WhatsApp Image 2026-07-07 at 10.29.08 AM (1).jpeg
  WhatsApp Image 2026-07-07 at 10.29.08 AM.jpeg
  WhatsApp Image 2026-07-07 at 10.46.15 AM.jpeg
  WhatsApp Image 2026-07-07 at 11.07.37 AM.jpeg
  WhatsApp Image 2026-07-07 at 11.09.01 AM.jpeg
  WhatsApp Image 2026-07-07 at 11.10.59 AM.jpeg
  WhatsApp Image 2026-07-07 at 8.40.14 AM.jpeg
  WhatsApp Image 2026-07-07 at 8.40.15 AM (1).jpeg
  WhatsApp Image 2026-07-07 at 8.40.15 AM (2).jpeg
  WhatsApp Image 2026-07-07 at 8.40.15 AM (3).jpeg
  WhatsApp Image 2026-07-07 at 8.40.15 AM (4).jpeg
  WhatsApp Image 2026-07-07 at 8.40.15 AM (5).jpeg
  WhatsApp Image 2026-07-07 at 8.40.15 AM (6).jpeg
  WhatsApp Image 2026-07-07 at 8.40.15 AM.jpeg
  WhatsApp Image 2026-07-07 at 8.40.16 AM (1).jpeg
  WhatsApp Image 2026-07-07 at 8.40.16 AM (2).jpeg
  WhatsApp Image 2026-07-07 at 8.40.16 AM (3).jpeg
  WhatsApp Image 2026-07-07 at 8.40.16 AM.jpeg
public/
  imagenes/
    arroz-pollo.jpeg
    bagre-salsa.jpeg
    bandeja-closeup.jpeg
    bandeja-paisa-sarten.jpeg
    bandeja-paisa.jpeg
    calentado-carne.jpeg
    calentado-casero.jpeg
    camarones-apanados.jpeg
    carne-ambiente.jpeg
    cazuela-mariscos.jpeg
    chorizos-parrilla.jpeg
    chorizos.jpeg
    chuleta-papas.jpeg
    churrasco.jpeg
    costilla-cerdo.jpeg
    hero.jpeg
    hero2.jpeg
    logo.png
    lomo-cerdo.jpeg
    milanesa-papas.jpeg
    mojarra-frita.jpeg
    pechuga-plancha.jpeg
    pescado-salsa.jpeg
    Recurso 2.png
    restaurante-dia.jpeg
    restaurante-interior.jpeg
    restaurante-noche.jpeg
    tamal-valluno.jpeg
    trucha.jpeg
src/
  app/
    globals.css
    layout.tsx
    page.tsx
  components/
    ui/
      Button.tsx
      MenuCard.tsx
      WhatsAppFloating.tsx
    BannerSection.tsx
    DeliverySection.tsx
    Footer.tsx
    Header.tsx
    HeroSection.tsx
    MapSection.tsx
    MenuSection.tsx
  utils/
    metadata.ts
.gitignore
copy_images.ps1
eslint.config.mjs
hero 2.jpeg
hero.jpeg
Logo.png
MENU LA FINCA.pdf
next.config.ts
package.json
postcss.config.mjs
tsconfig.json
</directory_structure>

<files>
This section contains the contents of the repository's files.

<file path="src/app/globals.css">
@import "tailwindcss";

@theme inline {
  --color-primary: #E8740C; /* Naranja Finca */
  --color-primary-dark: #C45D00;
  --color-primary-darker: #A04A00;
  --color-secondary: #FFF8F0; /* Crema Cálido */
  --color-secondary-light: #FFFFFF;
  --color-accent-red: #D32F2F; /* Rojo Brasa */
  --color-accent-green: #2E7D32; /* Verde Hoja */
  
  --font-sans: var(--font-inter), ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  --font-heading: var(--font-poppins), var(--font-inter), sans-serif;
  --font-display: var(--font-playfair), var(--font-poppins), serif;
}

:root {
  --background: #FFF8F0;
  --foreground: #3E2723; /* Marrón Madera */
}

body {
  background-color: var(--background);
  color: var(--foreground);
  font-family: var(--font-sans);
  overflow-x: hidden;
  scroll-behavior: smooth;
}

/* Custom scrollbar para una experiencia más premium */
::-webkit-scrollbar {
  width: 8px;
}
::-webkit-scrollbar-track {
  background: #FFF8F0;
}
::-webkit-scrollbar-thumb {
  background: var(--color-primary);
  border-radius: 4px;
}
::-webkit-scrollbar-thumb:hover {
  background: var(--color-primary-dark);
}

/* Utilidades adicionales */
@layer utilities {
  .text-shadow-strong {
    text-shadow: 2px 2px 4px rgba(0,0,0,0.4);
  }
}
</file>

<file path="src/app/layout.tsx">
import type { Metadata } from "next";
import { Inter, Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";
import { siteMetadata } from "@/utils/metadata";
import WhatsAppFloating from "@/components/ui/WhatsAppFloating";

const interSans = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const poppinsFont = Poppins({
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: siteMetadata.title,
  description: siteMetadata.description,
  keywords: siteMetadata.keywords,
  openGraph: {
    title: siteMetadata.title,
    description: siteMetadata.description,
    url: siteMetadata.url || "https://lafinca.example.com",
    siteName: "La Finca - Choclos y Asados",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "La Finca Food",
      },
    ],
    locale: "es_CO",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Schema markup for Local Restaurant SEO
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "name": "La Finca - Choclos y Asados",
    "image": "https://lafinca.example.com/icon.png",
    "@id": "https://lafinca.example.com",
    "url": "https://lafinca.example.com",
    "telephone": siteMetadata.telephone,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": siteMetadata.address || "Calle Principal",
      "addressLocality": siteMetadata.city || "Ciudad",
      "addressRegion": "Valle",
      "addressCountry": "CO"
    },
    "servesCuisine": ["Asados", "Comida Tradicional", "Choclos"],
    "priceRange": "$$",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        "opens": "12:00",
        "closes": "22:00"
      }
    ]
  };

  return (
    <html lang="es" className={`${interSans.variable} ${playfairDisplay.variable} ${poppinsFont.variable} overflow-x-hidden`}>
      <body className="min-h-screen bg-[#2a1610] text-[#f8f5f2] selection:bg-orange-500 selection:text-white flex flex-col font-sans">
        {children}
        <WhatsAppFloating />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
</file>

<file path="src/app/page.tsx">
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import BannerSection from "@/components/BannerSection";
import MenuSection from "@/components/MenuSection";
import DeliverySection from "@/components/DeliverySection";
import MapSection from "@/components/MapSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col justify-between w-full">
      <Header />
      <HeroSection />
      <BannerSection />
      <MenuSection />
      <DeliverySection />
      <MapSection />
      <Footer />
    </main>
  );
}
</file>

<file path="src/components/ui/Button.tsx">
"use client";

import React, { ButtonHTMLAttributes } from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  fullWidth = false,
  className = '',
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center font-bold rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 shadow-md cursor-pointer";
  
  const variants = {
    primary: "bg-primary text-white hover:opacity-90 focus:ring-primary",
    secondary: "bg-secondary text-primary hover:opacity-90 focus:ring-secondary",
    outline: "bg-transparent text-primary border-2 border-primary hover:bg-primary hover:text-white focus:ring-primary"
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base md:text-lg",
    lg: "px-8 py-4 text-lg md:text-xl"
  };

  const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`;

  return (
    <motion.button 
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={classes}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;
</file>

<file path="src/components/ui/MenuCard.tsx">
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
</file>

<file path="src/components/ui/WhatsAppFloating.tsx">
"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import { siteMetadata } from '@/utils/metadata';

export const WhatsAppFloating: React.FC = () => {
  return (
    <motion.a
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ 
        duration: 0.5,
        type: "spring",
        stiffness: 260,
        damping: 20
      }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      href={siteMetadata.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-[0_4px_14px_rgba(37,211,102,0.6)] flex items-center justify-center group"
      aria-label="Contactar por WhatsApp"
    >
      <span className="absolute right-full mr-4 bg-gray-900 text-white text-sm font-bold py-2 px-4 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap hidden md:block shadow-lg">
        ¡Haz tu pedido! 🌽🍖
      </span>
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ 
          repeat: Infinity, 
          duration: 2,
          ease: "easeInOut"
        }}
      >
        <FaWhatsapp className="text-4xl" />
      </motion.div>
      
      {/* Animated ping ring */}
      <span className="absolute inset-0 rounded-full border-2 border-[#25D366] animate-ping opacity-75"></span>
    </motion.a>
  );
};

export default WhatsAppFloating;
</file>

<file path="src/components/BannerSection.tsx">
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
</file>

<file path="src/components/DeliverySection.tsx">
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
</file>

<file path="src/components/Footer.tsx">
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
</file>

<file path="src/components/Header.tsx">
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
</file>

<file path="src/components/HeroSection.tsx">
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
</file>

<file path="src/components/MapSection.tsx">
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
</file>

<file path="src/components/MenuSection.tsx">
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
      </div>
    </section>
  );
}
</file>

<file path="src/utils/metadata.ts">
export const siteMetadata = {
  title: "La Finca - Choclos y Asados",
  description: "La Sazón que Buscas. Platos a la carta, almuerzo ejecutivo y menú variado todos los días en Cali.",
  telephone: "602 312 8186",
  whatsapp: "https://wa.me/573024029500",
  instagram: "@lafincarestaurante",
  url: "https://lafinca.example.com",
  address: "Avenida Pasoancho con 72 Esquina",
  city: "Cali",
  keywords: [
    "Restaurante Cali",
    "Choclos y Asados",
    "Bandeja Paisa",
    "Carnes a la Parrilla",
    "Domicilios Cali",
    "La Finca"
  ]
};
</file>

<file path=".gitignore">
# dependencies
/node_modules
/.pnp
.pnp.js

# testing
/coverage

# next.js
/.next/
/out/

# production
/build

# misc
.DS_Store
*.pem

# debug
npm-debug.log*
yarn-debug.log*
yarn-error.log*
.pnpm-debug.log*

# env files
.env*.local

# typescript
*.tsbuildinfo
next-env.d.ts
</file>

<file path="copy_images.ps1">
$files = @{
  "WhatsApp Image 2026-07-07 at 10.29.06 AM.jpeg" = "costilla-cerdo.jpeg"
  "WhatsApp Image 2026-07-07 at 10.29.07 AM (1).jpeg" = "churrasco.jpeg"
  "WhatsApp Image 2026-07-07 at 10.29.08 AM (1).jpeg" = "bandeja-paisa.jpeg"
  "WhatsApp Image 2026-07-07 at 10.29.08 AM.jpeg" = "calentado-carne.jpeg"
  "WhatsApp Image 2026-07-07 at 8.40.15 AM (1).jpeg" = "pechuga-plancha.jpeg"
  "WhatsApp Image 2026-07-07 at 8.40.15 AM.jpeg" = "cazuela-mariscos.jpeg"
  "WhatsApp Image 2026-07-07 at 8.40.15 AM (2).jpeg" = "chuleta-papas.jpeg"
  "WhatsApp Image 2026-07-07 at 8.40.15 AM (3).jpeg" = "carne-ambiente.jpeg"
  "WhatsApp Image 2026-07-07 at 8.40.15 AM (4).jpeg" = "trucha.jpeg"
  "WhatsApp Image 2026-07-07 at 8.40.15 AM (5).jpeg" = "pescado-salsa.jpeg"
  "WhatsApp Image 2026-07-07 at 8.40.15 AM (6).jpeg" = "mojarra-frita.jpeg"
  "WhatsApp Image 2026-07-07 at 8.40.16 AM.jpeg" = "lomo-cerdo.jpeg"
  "WhatsApp Image 2026-07-07 at 8.40.16 AM (1).jpeg" = "bagre-salsa.jpeg"
  "WhatsApp Image 2026-07-07 at 8.40.16 AM (2).jpeg" = "camarones-apanados.jpeg"
  "WhatsApp Image 2026-07-07 at 8.40.16 AM (3).jpeg" = "chorizos.jpeg"
  "WhatsApp Image 2026-07-07 at 11.07.37 AM.jpeg" = "arroz-pollo.jpeg"
  "WhatsApp Image 2026-07-07 at 11.09.01 AM.jpeg" = "calentado-casero.jpeg"
  "WhatsApp Image 2026-06-28 at 3.35.39 PM.jpeg" = "bandeja-paisa-sarten.jpeg"
  "WhatsApp Image 2026-06-28 at 3.56.05 PM.jpeg" = "tamal-valluno.jpeg"
  "WhatsApp Image 2026-06-23 at 1.39.55 PM.jpeg" = "restaurante-dia.jpeg"
  "WhatsApp Image 2026-07-04 at 1.27.58 PM (1).jpeg" = "bandeja-closeup.jpeg"
  "WhatsApp Image 2026-07-07 at 10.07.15 AM.jpeg" = "restaurante-interior.jpeg"
  "WhatsApp Image 2026-07-07 at 10.29.07 AM.jpeg" = "restaurante-noche.jpeg"
  "WhatsApp Image 2026-06-28 at 3.35.40 PM (1).jpeg" = "milanesa-papas.jpeg"
  "WhatsApp Image 2026-07-07 at 11.10.59 AM.jpeg" = "chorizos-parrilla.jpeg"
}

New-Item -ItemType Directory -Force -Path "public\imagenes"

Copy-Item "hero.jpeg" "public\imagenes\hero.jpeg" -ErrorAction SilentlyContinue
Copy-Item "Logo.png" "public\imagenes\logo.png" -ErrorAction SilentlyContinue

foreach ($key in $files.Keys) {
    $src = Join-Path "FOTOS" $key
    $dst = Join-Path "public\imagenes" $files[$key]
    if (Test-Path $src) {
        Copy-Item $src $dst
    }
}
Write-Host "Images copied successfully"
</file>

<file path="eslint.config.mjs">
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
</file>

<file path="next.config.ts">
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export', // <-- Añade esta línea
  images: {
    unoptimized: true
  }
};

export default nextConfig;
</file>

<file path="package.json">
{
  "name": "la-finca-web",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev -H 0.0.0.0",
    "build": "next build",
    "start": "next start",
    "lint": "eslint"
  },
  "dependencies": {
    "framer-motion": "^12.38.0",
    "next": "16.2.4",
    "react": "19.2.4",
    "react-dom": "19.2.4",
    "react-icons": "^5.6.0"
  },
  "devDependencies": {
    "@tailwindcss/postcss": "^4",
    "@types/node": "^20",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "eslint": "^9",
    "eslint-config-next": "16.2.4",
    "tailwindcss": "^4",
    "typescript": "^5"
  }
}
</file>

<file path="postcss.config.mjs">
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
</file>

<file path="tsconfig.json">
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "react-jsx",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": [
    "next-env.d.ts",
    "**/*.ts",
    "**/*.tsx",
    ".next/types/**/*.ts",
    ".next/dev/types/**/*.ts",
    "**/*.mts"
  ],
  "exclude": ["node_modules"]
}
</file>

</files>
```

## File: src/app/globals.css
```css
@import "tailwindcss";

@theme inline {
  --color-primary: #E8740C; /* Naranja Finca */
  --color-primary-dark: #C45D00;
  --color-primary-darker: #A04A00;
  --color-secondary: #FFF8F0; /* Crema Cálido */
  --color-secondary-light: #FFFFFF;
  --color-accent-red: #D32F2F; /* Rojo Brasa */
  --color-accent-green: #2E7D32; /* Verde Hoja */
  
  --font-sans: var(--font-inter), ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  --font-heading: var(--font-poppins), var(--font-inter), sans-serif;
  --font-display: var(--font-playfair), var(--font-poppins), serif;
}

:root {
  --background: #FFF8F0;
  --foreground: #3E2723; /* Marrón Madera */
}

body {
  background-color: var(--background);
  color: var(--foreground);
  font-family: var(--font-sans);
  overflow-x: hidden;
  scroll-behavior: smooth;
}

/* Custom scrollbar para una experiencia más premium */
::-webkit-scrollbar {
  width: 8px;
}
::-webkit-scrollbar-track {
  background: #FFF8F0;
}
::-webkit-scrollbar-thumb {
  background: var(--color-primary);
  border-radius: 4px;
}
::-webkit-scrollbar-thumb:hover {
  background: var(--color-primary-dark);
}

/* Utilidades adicionales */
@layer utilities {
  .text-shadow-strong {
    text-shadow: 2px 2px 4px rgba(0,0,0,0.4);
  }
}
```

## File: src/app/layout.tsx
```typescript
import type { Metadata } from "next";
import { Inter, Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";
import { siteMetadata } from "@/utils/metadata";
import WhatsAppFloating from "@/components/ui/WhatsAppFloating";

const interSans = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const poppinsFont = Poppins({
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: siteMetadata.title,
  description: siteMetadata.description,
  keywords: siteMetadata.keywords,
  openGraph: {
    title: siteMetadata.title,
    description: siteMetadata.description,
    url: siteMetadata.url || "https://lafinca.example.com",
    siteName: "La Finca - Choclos y Asados",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "La Finca Food",
      },
    ],
    locale: "es_CO",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Schema markup for Local Restaurant SEO
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "name": "La Finca - Choclos y Asados",
    "image": "https://lafinca.example.com/icon.png",
    "@id": "https://lafinca.example.com",
    "url": "https://lafinca.example.com",
    "telephone": siteMetadata.telephone,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": siteMetadata.address || "Calle Principal",
      "addressLocality": siteMetadata.city || "Ciudad",
      "addressRegion": "Valle",
      "addressCountry": "CO"
    },
    "servesCuisine": ["Asados", "Comida Tradicional", "Choclos"],
    "priceRange": "$$",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        "opens": "12:00",
        "closes": "22:00"
      }
    ]
  };

  return (
    <html lang="es" className={`${interSans.variable} ${playfairDisplay.variable} ${poppinsFont.variable} overflow-x-hidden`}>
      <body className="min-h-screen bg-[#2a1610] text-[#f8f5f2] selection:bg-orange-500 selection:text-white flex flex-col font-sans">
        {children}
        <WhatsAppFloating />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
```

## File: src/app/page.tsx
```typescript
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import BannerSection from "@/components/BannerSection";
import MenuSection from "@/components/MenuSection";
import DeliverySection from "@/components/DeliverySection";
import MapSection from "@/components/MapSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col justify-between w-full">
      <Header />
      <HeroSection />
      <BannerSection />
      <MenuSection />
      <DeliverySection />
      <MapSection />
      <Footer />
    </main>
  );
}
```

## File: src/components/BannerSection.tsx
```typescript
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
```

## File: src/components/DeliverySection.tsx
```typescript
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
```

## File: src/components/Footer.tsx
```typescript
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
```

## File: src/components/Header.tsx
```typescript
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
```

## File: src/components/HeroSection.tsx
```typescript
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
```

## File: src/components/MapSection.tsx
```typescript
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
```

## File: src/components/MenuSection.tsx
```typescript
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
      </div>
    </section>
  );
}
```

## File: src/components/ui/Button.tsx
```typescript
"use client";

import React, { ButtonHTMLAttributes } from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  fullWidth = false,
  className = '',
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center font-bold rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 shadow-md cursor-pointer";
  
  const variants = {
    primary: "bg-primary text-white hover:opacity-90 focus:ring-primary",
    secondary: "bg-secondary text-primary hover:opacity-90 focus:ring-secondary",
    outline: "bg-transparent text-primary border-2 border-primary hover:bg-primary hover:text-white focus:ring-primary"
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base md:text-lg",
    lg: "px-8 py-4 text-lg md:text-xl"
  };

  const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`;

  return (
    <motion.button 
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={classes}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;
```

## File: src/components/ui/MenuCard.tsx
```typescript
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
```

## File: src/components/ui/WhatsAppFloating.tsx
```typescript
"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import { siteMetadata } from '@/utils/metadata';

export const WhatsAppFloating: React.FC = () => {
  return (
    <motion.a
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ 
        duration: 0.5,
        type: "spring",
        stiffness: 260,
        damping: 20
      }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      href={siteMetadata.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-[0_4px_14px_rgba(37,211,102,0.6)] flex items-center justify-center group"
      aria-label="Contactar por WhatsApp"
    >
      <span className="absolute right-full mr-4 bg-gray-900 text-white text-sm font-bold py-2 px-4 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap hidden md:block shadow-lg">
        ¡Haz tu pedido! 🌽🍖
      </span>
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ 
          repeat: Infinity, 
          duration: 2,
          ease: "easeInOut"
        }}
      >
        <FaWhatsapp className="text-4xl" />
      </motion.div>
      
      {/* Animated ping ring */}
      <span className="absolute inset-0 rounded-full border-2 border-[#25D366] animate-ping opacity-75"></span>
    </motion.a>
  );
};

export default WhatsAppFloating;
```

## File: src/utils/metadata.ts
```typescript
export const siteMetadata = {
  title: "La Finca - Choclos y Asados",
  description: "La Sazón que Buscas. Platos a la carta, almuerzo ejecutivo y menú variado todos los días en Cali.",
  telephone: "602 312 8186",
  whatsapp: "https://wa.me/573024029500",
  instagram: "@lafincarestaurante",
  url: "https://lafinca.example.com",
  address: "Avenida Pasoancho con 72 Esquina",
  city: "Cali",
  keywords: [
    "Restaurante Cali",
    "Choclos y Asados",
    "Bandeja Paisa",
    "Carnes a la Parrilla",
    "Domicilios Cali",
    "La Finca"
  ]
};
```

## File: tsconfig.json
```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "react-jsx",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": [
    "next-env.d.ts",
    "**/*.ts",
    "**/*.tsx",
    ".next/types/**/*.ts",
    ".next/dev/types/**/*.ts",
    "**/*.mts"
  ],
  "exclude": ["node_modules"]
}
```
