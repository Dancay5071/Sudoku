# Sudoku Premium

Un juego de Sudoku moderno, limpio y profesional desarrollado en React. 
Diseñado para ofrecer una experiencia relajante con funcionalidades avanzadas de accesibilidad y soporte tanto para móvil como para escritorio.

## Características Principales

*   **Modos de Juego Flexibles:** 
    *   **Clásico (9x9):** El formato tradicional con números del 1 al 9.
    *   **Hexadecimal (16x16):** Un desafío mayor con valores del 0 a la F.
*   **Dificultades Adaptativas:** Fácil, Medio y Difícil, que ajustan la cantidad de números pre-rellenados y el número de vidas (errores permitidos) del jugador.
*   **Sistema de Vidas y Puntajes:** Castiga los errores y recompensa la velocidad y precisión mediante un sistema de puntaje y un Leaderboard.
*   **Auto-guardado (Persistencia Local):** Si cierras la pestaña por accidente, tu partida (tablero, tiempo y vidas) se guarda automáticamente en el navegador y puedes retomarla cuando quieras.
*   **Sistema Anti-Trampas (Pausa):** Botón de pausa que oculta el tablero mediante un elegante efecto de desenfoque (`blur`) y detiene el temporizador, evitando que el usuario piense jugadas gratis.
*   **Auto-limpieza de Notas:** Cuando aciertas un número, el juego limpia automáticamente las notas coincidentes en la misma fila, columna y cuadrícula, mejorando drásticamente la calidad de vida del usuario.
*   **Soporte Multidispositivo (Numpad):** Incluye un teclado numérico táctil dinámico (Numpad) que se activa únicamente en dispositivos móviles o tablets, asegurando la mejor experiencia independientemente del hardware.
*   **Tema Papel en Blanco (Dibujado a Mano):** Estética de hoja de papel con textura sutil, tipografía manuscrita y líneas SVG animadas con movimiento orgánico (respetando `prefers-reduced-motion`).

## Tecnologías

*   **[React](https://react.dev/):** Biblioteca principal de UI.
*   **[Vite](https://vitejs.dev/):** Bundler y entorno de desarrollo ultra-rápido.
*   **[Framer Motion](https://www.framer.com/motion/):** Para transiciones de interfaz, micro-interacciones y animaciones fluidas (modales, botones, corazones).
*   **[Lucide React](https://lucide.dev/):** Set de iconos vectoriales modernos y ligeros.
*   **[Vitest](https://vitest.dev/) & [Oxlint](https://oxc.rs/):** Testing unitario y linting estricto.

## Cómo ejecutar el proyecto

El código de la aplicación se encuentra dentro de la carpeta `sudoku-app/`:

```bash
cd sudoku-app
npm install
npm run dev
```

### Scripts disponibles (dentro de `sudoku-app/`)

*   `npm run dev` — Inicia el servidor de desarrollo de Vite.
*   `npm test` — Ejecuta la suite de tests unitarios con Vitest.
*   `npm run lint` — Ejecuta `oxlint --deny-warnings`.
*   `npm run build` — Genera el build de producción en `dist/`.

### Leaderboard con Supabase (opcional)

Si no configuras Supabase, el leaderboard funciona automáticamente usando `localStorage` como respaldo. Para habilitar el ranking remoto:

1. Copia `sudoku-app/.env.example` a `sudoku-app/.env.local` y completa `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY`.
2. Ejecuta `sudoku-app/supabase/migrations/001_high_scores_security.sql` en el **SQL Editor** de tu proyecto de Supabase para crear la tabla, las validaciones en servidor (`CHECK`) y las políticas RLS.


## Soporte al Proyecto

Si te gusta este proyecto, puedes apoyar el desarrollo a través del sistema integrado de Cafecito/Donaciones dentro de la misma aplicación, haciendo clic en el icono de la taza de café en el menú superior.

