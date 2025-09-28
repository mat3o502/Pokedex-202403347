# Mini Pokédex Walter Gonzalez

Una Pokédex web interactiva que consume la PokéAPI, desarrollada con HTML, CSS (BEM) y JavaScript puro como proyecto académico para la Universidad Da Vinci de Guatemala.

## 🚀 Características

### Funcionalidades Principales

- **Tres vistas diferentes**: Pokémon iniciales (20), todos los Pokémon (151), Pokémon legendarios
- **Búsqueda avanzada**: Por nombre o ID del Pokémon
- **Filtrado por tipo**: 20 tipos diferentes disponibles
- **Sistema de favoritos**: Persistencia en localStorage
- **Detalles completos**: Estadísticas, tipos, altura, peso y experiencia base

### ✨ Extras Implementados

- **Portada visual inicial** con imágenes de Ash y Mewtwo
- **Diseño completamente responsive** con layout de 2 columnas
- **Modo Pokédex** con tema interactivo y bordes estilo consola
- **Sistema de audio** con música de fondo y efectos de sonido
- **Tooltips informativos** al hacer hover sobre los Pokémon
- **Notificaciones del sistema** para acciones del usuario
- **Badges legendarios** para Pokémon especiales
- **Barras de estadísticas** visuales y animadas
- **Navegación por botones** con estados activos

## 📋 Requisitos Cumplidos

### Del PDF de Instrucciones

- ✅ **Pantalla inicial** con campo de búsqueda y Pokémon iniciales
- ✅ **Detalle completo del Pokémon** (nombre, imagen, tipos, altura, peso, stats)
- ✅ **Sistema de favoritos** con localStorage
- ✅ **Fetch API** para consumo de PokéAPI
- ✅ **CSS responsive** y metodología BEM
- ✅ **Manipulación del DOM** para renderizado dinámico
- ✅ **Eventos en JavaScript** para búsqueda y favoritos

## 🛠️ Tecnologías Utilizadas

- **Frontend**: HTML5, CSS3 (BEM), JavaScript ES6+
- **API**: [PokéAPI](https://pokeapi.co/)
- **Almacenamiento**: LocalStorage
- **Compatibilidad**: Navegadores modernos
- **Metodología**: BEM para CSS

## 🚀 Cómo Usar

1. **Descarga** el proyecto
2. **Abre** `index.html` en tu navegador
3. **Explora** las diferentes vistas y funcionalidades

### Navegación Básica

- **🚀 Iniciales**: Muestra los primeros 20 Pokémon
- **🌍 Todos**: Muestra los 151 Pokémon de la primera generación
- **⭐ Legendarios**: Filtra solo Pokémon legendarios
- **🔍 Búsqueda**: Busca por nombre o ID (ej: "pikachu" o "025")
- **🎮 Modo Pokédex**: Activa el tema estilo consola Pokémon
- **🎵/🔊**: Controla música y efectos de sonido

### Interacciones

- **Click en tarjeta**: Ver detalles completos del Pokémon
- **Corazón 🤍/❤️**: Marcar/desmarcar como favorito
- **Hover**: Muestra tooltip con información rápida
- **Filtro por tipo**: Selecciona un tipo específico del dropdown

## 📁 Estructura del Proyecto

PARCIAL POKEDEX/
├── index.html
├── style.css
├── app.js
├── README.md
├── sonidos/
│   ├── Agregar.mp3
│   ├── Atrapar.mp3
│   └── Pikachu.mp3
└── img/
    ├── portada-ash.jpg
    └── portada-mewtwo.jpg

## 🎯 Metodología BEM

El proyecto utiliza la metodología BEM para nombres de clases:

```css
/* Bloques principales */
.pokedex {}                    /* Bloque principal */
.pokemon-card {}               /* Bloque de tarjeta */
.controls {}                   /* Bloque de controles */

/* Elementos */
.pokedex__header {}           /* Elemento del bloque pokedex */
.pokedex__title {}            /* Elemento del bloque pokedex */
.pokemon-card__name {}        /* Elemento del bloque pokemon-card */
.pokemon-card__image {}       /* Elemento del bloque pokemon-card */

/* Modificadores */
.pokedex__nav-btn--active {}  /* Modificador del elemento nav-btn */
.pokemon-card--fire {}        /* Modificador por tipo */
.pokemon-card--legendary {}   /* Modificador para legendarios */
.card-favorite-btn--active {} /* Modificador para favoritos activos */
```

## 🔧 Funcionalidades Técnicas

### Consumo de API

- Fetch de 151 Pokémon de la primera generación
- Datos completos: sprites, stats, tipos, altura, peso
- Manejo de errores y loading states

### Persistencia

- Favoritos guardados en localStorage
- Configuración de audio persistente
- Modo Pokédex guardado entre sesiones

### Responsividad

- **Desktop**: Layout de 2 columnas (lista + sidebar)
- **Tablet**: Adaptación fluida
- **Mobile**: Una columna, elementos reorganizados

### Experiencia de Usuario

- Animaciones CSS suaves
- Feedback visual inmediato
- Navegación intuitiva
- Estados de carga y vacío

## 🎮 Controles Especiales

- **Modo Pokédex**: Transforma la UI a tema de consola
- **Audio**: Música ambiental y SFX para acciones
- **Tooltips**: Información rápida sin cambiar de vista
- **Notificaciones**: Confirmación de acciones importantes

---

**Desarrollado por:** Walter Gonzalez  
**Materia:** Programación Web 2  
**Universidad:** Universidad Da Vinci de Guatemala  
**Fecha:** Septiembre 2025  
