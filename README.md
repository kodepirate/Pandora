# 🎬 Pandora - Cinematic Web Experience

![Pandora Preview](public/preview.jpg) <!-- Update with your actual preview image path -->

Pandora is a high-end, cinematic single-page web experience built with modern web technologies. Designed with an editorial aesthetic, it features a custom-coded seamless video background loop and premium micro-interactions powered by Framer Motion. 

The goal of this project is to create an immersive, tactile digital haven—emphasizing deep work, pure flows, and a balance of striking visuals with organic motion physics.

## ✨ Features

- **Seamless Video Looping**: A custom `requestAnimationFrame` implementation handles fluid fade-in and fade-out transitions to ensure the background video loops without harsh cuts. 
- **Magnetic UI Elements**: Navigation links, logos, and call-to-action buttons feature physics-based "magnetic" wrappers that attract to the user's mouse for a highly tactile feel.
- **Custom Morphing Cursor**: A spring-animated custom cursor that dynamically tracks movement and uses `mix-blend-mode` to invert colors when hovering over text and buttons.
- **Parallax Typography**: The central typography and hero elements subtly drift and shift based on real-time mouse coordinates, creating a feeling of 3D depth.
- **Filmic Noise Overlay**: Uses SVG `<feTurbulence>` to render an incredibly lightweight, authentic film grain texture over the interface.
- **Editorial Typography System**: Paired "Instrument Serif" for high-end, cinematic display headers with "Inter" for crisp, highly readable utility text. 
- **High-Contrast Dark Aesthetic**: Polished to perfection, text elements and components are intentionally inverted to maintain complete legibility against a bright, fully-unobstructed video background.

## 🛠 Tech Stack

- **Framework**: [React](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations & Physics**: [Framer Motion](https://www.framer.com/motion/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Fonts**: `@fontsource/instrument-serif`, `@fontsource/inter` (Google Fonts)

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+)
- npm or pnpm or yarn or bun

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/pandora.git
   cd pandora
   ```

2. Install the dependencies:
   ```bash
   npm install
   ```

3. Add your background video:
   Place your desired high-quality looping video in the `/public` directory and name it `bg-video.mp4`.

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and navigate to `http://localhost:5173`.

## 📂 Project Structure

```text
pandora/
├── public/
│   ├── bg-video.mp4           # 100% visible background video
│   └── favicon.svg            
├── src/
│   ├── components/            
│   │   ├── CustomCursor.tsx     # Custom spring-animated cursor
│   │   ├── MagneticButton.tsx   # Mouse proximity wrapper
│   │   └── NoiseOverlay.tsx     # SVG film grain generating component
│   ├── styles/
│   │   ├── fonts.css          # Typography configurations 
│   │   └── theme.css          # Core keyframe animations and variables
│   ├── App.tsx                # Main view layout and video looping logic
│   ├── index.css              # Global Tailwind v4 injections
│   └── main.tsx               # Entry Point
├── index.html                 # App scaffold and Title element
├── tailwind.config.js         # Basic theme expansion configs
└── vite.config.ts             # Vite + Tailwind v4 Plugin setup
```

## 🤝 Contributing

Contributions, issues and feature requests are welcome!
Feel free to check out the [issues page](https://github.com/yourusername/pandora/issues).

## 📝 License

This project is [MIT](https://opensource.org/licenses/MIT) licensed.
