# Instrucciones para agregar imágenes

## Estructura de carpetas

Coloca tus imágenes en la siguiente estructura:

```
src/
└── assets/
    ├── backgrounds/
    │   ├── fondo-1.jpg (o .png)
    │   └── fondo-2.jpg (o .png)
    └── icons/
        ├── ia.svg (o .png)
        ├── metodologia.svg
        ├── velocidad.svg
        ├── comunicacion.svg
        ├── confianza.svg
        └── calidad.svg
```

## Si tus imágenes están en la carpeta `multimedia/`

1. Copia las imágenes de fondo a `src/assets/backgrounds/`:
   - fondo-1.jpg → `src/assets/backgrounds/fondo-1.jpg`
   - fondo-2.jpg → `src/assets/backgrounds/fondo-2.jpg`

2. Copia los iconos a `src/assets/icons/`:
   - Asegúrate de que los nombres coincidan con:
     - `ia.svg` (o el nombre que corresponda a IA)
     - `metodologia.svg`
     - `velocidad.svg`
     - `comunicacion.svg`
     - `confianza.svg`
     - `calidad.svg`

## Si los nombres de tus archivos son diferentes

Edita el archivo `src/components/Features.jsx` y actualiza las rutas en el array `features`:

```jsx
iconPath: '/src/assets/icons/tu-nombre-de-archivo.svg'
```

## Formatos soportados

- **Fondos**: `.jpg`, `.jpeg`, `.png`, `.webp`
- **Iconos**: `.svg` (recomendado), `.png`

## Nota

Si los iconos no se encuentran, se mostrarán los emojis como respaldo automáticamente.
