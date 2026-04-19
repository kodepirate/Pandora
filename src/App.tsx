import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useTransform, AnimatePresence } from 'framer-motion';
import { CustomCursor } from './components/CustomCursor';
import { NoiseOverlay } from './components/NoiseOverlay';
import { MagneticButton } from './components/MagneticButton';
import JourneyPage from './components/JourneyPage';

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'journey'>('home');
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoOpacity, setVideoOpacity] = useState(0);

  // Parallax Setup
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    // Normalize from -0.5 to 0.5
    mouseX.set(clientX / innerWidth - 0.5);
    mouseY.set(clientY / innerHeight - 0.5);
  };

  // Small translation amounts for parallax
  const parallaxX = useTransform(mouseX, [-0.5, 0.5], [-20, 20]);
  const parallaxY = useTransform(mouseY, [-0.5, 0.5], [-10, 10]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let rAFId: number;
    let isTransitioning = false;

    const checkVideoTime = () => {
      if (!video.duration || isTransitioning) {
        rAFId = requestAnimationFrame(checkVideoTime);
        return;
      }

      const { currentTime, duration } = video;
      
      if (currentTime < 0.5) {
        setVideoOpacity(currentTime / 0.5);
      } else if (duration - currentTime < 0.5) {
        setVideoOpacity((duration - currentTime) / 0.5);
      } else {
        setVideoOpacity(1);
      }

      rAFId = requestAnimationFrame(checkVideoTime);
    };

    const handleEnded = () => {
      isTransitioning = true;
      setVideoOpacity(0);
      
      setTimeout(() => {
        if (video) {
          video.currentTime = 0;
          video.play().catch(e => console.error("Playback failed", e));
        }
        isTransitioning = false;
      }, 100);
    };

    video.addEventListener('ended', handleEnded);
    rAFId = requestAnimationFrame(checkVideoTime);

    video.play().catch(e => console.error("Autoplay failed", e));

    return () => {
      cancelAnimationFrame(rAFId);
      video.removeEventListener('ended', handleEnded);
    };
  }, []);

  // If on journey page, render it instead
  if (currentPage === 'journey') {
    return (
      <AnimatePresence mode="wait">
        <motion.div
          key="journey"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <JourneyPage onBack={() => setCurrentPage('home')} />
        </motion.div>
      </AnimatePresence>
    );
  }

  return (
    <div 
      className="relative min-h-screen w-full overflow-hidden bg-white cursor-none selection:bg-black selection:text-white"
      onMouseMove={handleMouseMove}
    >
      <NoiseOverlay />
      <CustomCursor />

      {/* Background Video Layer */}
      <video
        ref={videoRef}
        src="/bg-video.mp4"
        muted
        playsInline
        className="absolute w-full h-full object-cover z-0"
        style={{ 
          top: '300px', 
          inset: 'auto 0 0 0',
          opacity: videoOpacity 
        }}
      />
      
      {/* Subtle Gradient Overlay to maintain black text readability while keeping video visible */}
      {/* Intentionally removed to make the video highly visible, per user request */}

      {/* Navigation Bar */}
      <nav className="relative z-10 flex justify-between items-center px-8 py-6 max-w-7xl mx-auto drop-shadow-sm">
        <MagneticButton intensity={0.1}>
          <div className="text-3xl tracking-tight text-black font-['Instrument_Serif'] cursor-pointer">
            Pandora<sup>®</sup>
          </div>
        </MagneticButton>
        
        <div className="flex gap-8 items-center">
          <ul className="flex gap-8 text-sm">
            <MagneticButton intensity={0.2}><li><a href="#" className="text-black transition-opacity hover:opacity-100 font-medium">Home</a></li></MagneticButton>
            <MagneticButton intensity={0.2}><li><a href="#" className="text-black/60 transition-colors hover:text-black">Studio</a></li></MagneticButton>
            <MagneticButton intensity={0.2}><li><a href="#" className="text-black/60 transition-colors hover:text-black">About</a></li></MagneticButton>
            <MagneticButton intensity={0.2}><li><a href="#" className="text-black/60 transition-colors hover:text-black">Journal</a></li></MagneticButton>
            <MagneticButton intensity={0.2}><li><a href="#" className="text-black/60 transition-colors hover:text-black">Reach Us</a></li></MagneticButton>
          </ul>
          
          <MagneticButton intensity={0.3}>
            <button
              onClick={() => setCurrentPage('journey')}
              className="bg-black text-white font-medium rounded-full px-6 py-2.5 text-sm hover:scale-[1.03] transition-transform cursor-pointer"
            >
              Begin Journey
            </button>
          </MagneticButton>
        </div>
      </nav>

      {/* Hero Section */}
      <main 
        className="relative z-10 flex flex-col items-center justify-center text-center px-6" 
        style={{ paddingTop: 'calc(8rem - 75px)', paddingBottom: '10rem' }}
      >

        <motion.h1 
          className="animate-fade-rise font-['Instrument_Serif'] text-5xl sm:text-7xl md:text-8xl max-w-7xl font-normal text-black relative z-10 drop-shadow-sm"
          style={{ x: parallaxX, y: parallaxY, lineHeight: 0.95, letterSpacing: '-2.46px' }}
        >
          Beyond <span className="italic text-black/60">silence,</span> we build <span className="italic text-black/60">the eternal.</span>
        </motion.h1>
        
        <motion.p 
          style={{ x: parallaxX, y: parallaxY }}
          className="animate-fade-rise-delay text-base sm:text-lg max-w-2xl mt-8 leading-relaxed text-black/70 relative z-10 drop-shadow-sm"
        >
          Building platforms for brilliant minds, fearless makers, and thoughtful souls. Through the noise, we craft digital havens for deep work and pure flows.
        </motion.p>

        <MagneticButton intensity={0.2} className="mt-12 z-10">
          <button
            onClick={() => setCurrentPage('journey')}
            className="animate-fade-rise-delay-2 rounded-full px-14 py-5 text-base bg-black font-medium text-white hover:scale-[1.03] transition-transform shadow-xl cursor-pointer"
          >
            Begin Journey
          </button>
        </MagneticButton>


      </main>
    </div>
  );
}

export default App;
