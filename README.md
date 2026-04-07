# 🎮 JuegoContador

Aplicación web construida en **React + Vite** como desafío técnico para el puesto de Desarrollador FrontEnd React Junior.

## Descripción

JuegoContador es un juego en el que el usuario debe clickear un botón la mayor cantidad de veces posible en **5 segundos**. El juego guarda el puntaje máximo histórico de la sesión.

### Flujo del juego

1. Se muestra el botón **▶ Iniciar** habilitado y el botón **👆 ¡Clickeame!** deshabilitado.
2. Al presionar **Iniciar**, se muestra una cuenta regresiva: `Preparados → Listos → Ya` (1 segundo cada mensaje).
3. Al aparecer **Ya**, el botón de clickeo se habilita durante **5 segundos**. Se ve en pantalla el tiempo restante y el contador actual.
4. Al terminar el tiempo, el botón de clickeo se deshabilita y el de inicio vuelve a habilitarse.
5. Si el puntaje actual supera el máximo histórico, se actualiza y se muestra `🏆 ¡Nuevo récord!`.

---

## ▶ Cómo correr la solución en local

### Requisitos previos

- [Node.js](https://nodejs.org/) v18 o superior
- npm v9 o superior (incluido con Node.js)

### Pasos

```bash
# 1. Clonar el repositorio
git clone <URL_DEL_REPO>
cd juego-contador

# 2. Instalar dependencias
npm install

# 3. Iniciar el servidor de desarrollo
npm run dev
```

Luego abrir el navegador en **http://localhost:5173**

### Otros comandos

| Comando | Descripción |
|---|---|
| `npm run build` | Genera la build de producción en `/dist` |
| `npm run preview` | Previsualiza la build de producción localmente |

---

## 🗂 Estructura del proyecto

```
src/
├── App.jsx                     # Punto de entrada de la app
├── index.css                   # Estilos base globales
└── components/
    ├── JuegoContador.jsx       # Componente principal del juego
    └── JuegoContador.css       # Estilos del juego
```

---

## ⚙️ Supuestos y consideraciones

- **Puntaje máximo**: se mantiene solo durante la sesión activa del navegador (sin persistencia en `localStorage`). Si se quisiera persistencia entre sesiones, sería trivial agregar `localStorage.getItem/setItem`.
- **Cuenta regresiva**: los mensajes se muestran cada 1 segundo exacto mediante `setInterval`. Al mostrar "Ya" se agrega un pequeño delay de 200ms antes de iniciar el timer de juego para que el usuario pueda leer el mensaje.
- **Componente único**: toda la lógica reside en `JuegoContador.jsx` por tratarse de un componente pequeño y autocontenido. Si la app creciera, se extraerían hooks personalizados (`useCountdown`, `useGameTimer`).
- **Sin librerías externas de UI**: se optó por CSS propio en lugar de MUI para evitar dependencias innecesarias en un componente tan simple.
- **Accesibilidad**: los botones usan el atributo `disabled` nativo de HTML, correctamente anunciado por lectores de pantalla.

---

## 🛠 Tecnologías

- [React 19](https://react.dev/)
- [Vite 8](https://vite.dev/)
- CSS personalizado (sin librerías de UI externas)
