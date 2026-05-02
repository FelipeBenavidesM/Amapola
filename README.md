# 🌸 Escuela de Lenguaje Amapola — Next.js 14

Landing page oficial construida con **Next.js 14 App Router**, Tailwind CSS y TypeScript.

## 🚀 Inicio rápido

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo
npm run dev

# 3. Abrir en el navegador
open http://localhost:3000
```

## 📁 Arquitectura del proyecto

```
amapola/
├── app/                        # App Router (Next.js 14)
│   ├── layout.tsx              # Root layout (HTML, metadata, fonts)
│   └── page.tsx                # Página de inicio
│
├── components/
│   ├── layout/                 # Componentes estructurales
│   │   ├── Header.tsx          # Barra de navegación superior
│   │   ├── Footer.tsx          # Pie de página
│   │   └── BottomNav.tsx       # Navegación móvil fija
│   │
│   ├── sections/               # Secciones de la landing page
│   │   ├── HeroSection.tsx     # Sección principal / portada
│   │   ├── ServicesSection.tsx # Servicios ofrecidos
│   │   ├── CampusSection.tsx   # Sedes / ubicaciones
│   │   ├── WhyUsSection.tsx    # Por qué elegirnos
│   │   └── CtaSection.tsx      # Llamada a la acción final
│   │
│   └── ui/                     # Componentes reutilizables
│       ├── Button.tsx          # Botón con variantes (filled, outlined, whatsapp...)
│       └── Icon.tsx            # Wrapper para Material Symbols
│
├── lib/
│   └── config.ts               # ⚙️  CONFIGURACIÓN CENTRAL (contenido, datos, links)
│
├── styles/
│   └── globals.css             # Estilos globales + Tailwind
│
├── tailwind.config.ts          # Design tokens (colores, tipografía, animaciones)
├── next.config.mjs             # Configuración de Next.js
└── tsconfig.json               # TypeScript config
```

## ⚙️ Personalización

### Actualizar contenido y datos
Todo el contenido editable está centralizado en **`lib/config.ts`**:
- `siteConfig` → nombre, teléfono, WhatsApp, redes sociales
- `services` → servicios con iconos y colores
- `campuses` → sedes con dirección e imagen
- `whyUs` → puntos diferenciales

### Cambiar colores / design tokens
Editar **`tailwind.config.ts`** → sección `colors`

### Agregar nuevas páginas
Crear carpetas en `app/`:
```
app/
├── servicios/
│   └── page.tsx
├── contacto/
│   └── page.tsx
└── privacidad/
    └── page.tsx
```

## 🛠️ Stack tecnológico

| Tecnología | Versión | Uso |
|---|---|---|
| Next.js | 14.x | Framework React con App Router |
| React | 18.x | UI Library |
| TypeScript | 5.x | Tipado estático |
| Tailwind CSS | 3.x | Estilos utilitarios |
| Plus Jakarta Sans | — | Fuente display (títulos) |
| Be Vietnam Pro | — | Fuente body (texto) |
| Material Symbols | — | Iconografía |

## 📱 Características

- ✅ Diseño **mobile-first** con navegación inferior adaptativa
- ✅ **SEO** optimizado con metadata en layout.tsx
- ✅ Imágenes optimizadas con `next/image`
- ✅ Tipografía con Google Fonts cargada eficientemente
- ✅ Arquitectura **escalable** y separación de responsabilidades
- ✅ Configuración central en `lib/config.ts`
- ✅ TypeScript estricto

## 🚢 Deploy en Vercel

```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
vercel
```

O conecta tu repositorio en [vercel.com](https://vercel.com) para deploy automático en cada push.
