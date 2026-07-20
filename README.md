# Aplicación Móvil Transit Stop

![React Native](https://img.shields.io/badge/React%20Native-20232A?style=flat&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?style=flat&logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-06B6D4?style=flat&logo=tailwindcss&logoColor=white)
![Bun](https://img.shields.io/badge/Bun-FF6164?style=flat&logo=bun&logoColor=white)

## ¿De qué trata?

Aplicación móvil de transporte público que muestra rutas en un mapa y calcula las rutas más óptimas para llegar a tu destino. El mapeo y el cálculo de rutas óptimas se realizan en el backend de este repositorio: [Hackaton-OpenTripPlanner](https://github.com/Troy8203/Hackaton-OpenTripPlanner).

## Tecnología

- **React Native + Expo** (Expo Router para navegación por archivos)
- **TypeScript** en modo estricto
- **MapLibre** para el mapa
- **Apollo Client + GraphQL** para consultar el servidor de rutas (OpenTripPlanner)
- **Uniwind / Tailwind CSS** + **HeroUI Native** para la UI
- **Zustand** para estado global y **Bun** como runtime/gestor de paquetes

## Arquitectura

```
src/
├── app/        # Pantallas y navegación (auth, onboarding, tabs)
├── feature/    # Módulos por funcionalidad (auth, maps)
├── core/       # Componentes base, hooks y cliente GraphQL
└── shared/     # Componentes, configuración, constantes e íconos comunes
```

## Empezar

```bash
bun install
bun run android   # o: bun run start
```
