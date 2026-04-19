import { motion, type Variants } from 'framer-motion';
import { MagneticButton } from './MagneticButton';
import { CustomCursor } from './CustomCursor';
import { NoiseOverlay } from './NoiseOverlay';

interface JourneyPageProps {
  onBack: () => void;
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  }),
};

const journeySteps = [
  {
    number: '01',
    title: 'Discovery',
    description:
      'We begin by listening — understanding your vision, your audience, and the story only you can tell.',
  },
  {
    number: '02',
    title: 'Architecture',
    description:
      'From concept to blueprint, we design systems that breathe. Structure meets soul.',
  },
  {
    number: '03',
    title: 'Craftsmanship',
    description:
      'Every pixel, every interaction, every line of code — obsessively refined until it feels inevitable.',
  },
  {
    number: '04',
    title: 'Launch & Beyond',
    description:
      'We don\'t disappear at launch. We stay, iterate, and evolve — because great work is never truly finished.',
  },
];

export default function JourneyPage({ onBack }: JourneyPageProps) {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-white cursor-none selection:bg-black selection:text-white">
      <NoiseOverlay />
      <CustomCursor />

      {/* Navigation */}
      <nav className="relative z-10 flex justify-between items-center px-8 py-6 max-w-7xl mx-auto">
        <MagneticButton intensity={0.1}>
          <button
            onClick={onBack}
            className="text-3xl tracking-tight text-black font-['Instrument_Serif'] cursor-pointer"
          >
            Pandora<sup>®</sup>
          </button>
        </MagneticButton>

        <MagneticButton intensity={0.2}>
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-sm text-black/60 hover:text-black transition-colors cursor-pointer"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Back Home
          </button>
        </MagneticButton>
      </nav>

      {/* Hero */}
      <header className="relative z-10 flex flex-col items-center text-center px-6 pt-16 pb-24">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-sm tracking-[0.3em] uppercase text-black/40 mb-6"
        >
          The Process
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-['Instrument_Serif'] text-5xl sm:text-7xl md:text-8xl max-w-5xl font-normal text-black"
          style={{ lineHeight: 0.95, letterSpacing: '-2px' }}
        >
          How we bring <span className="italic text-black/60">visions</span> to life.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="text-base sm:text-lg max-w-2xl mt-8 leading-relaxed text-black/60"
        >
          Every project is a journey. Here's a glimpse of the path we walk
          together — from the first spark of an idea to a living, breathing
          experience.
        </motion.p>
      </header>

      {/* Journey Steps */}
      <section className="relative z-10 max-w-5xl mx-auto px-8 pb-32">
        <div className="grid gap-0">
          {journeySteps.map((step, i) => (
            <motion.div
              key={step.number}
              custom={i}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="group grid grid-cols-[80px_1fr] sm:grid-cols-[120px_1fr] gap-6 sm:gap-12 py-12 border-t border-black/10"
            >
              <span className="font-['Instrument_Serif'] text-4xl sm:text-5xl text-black/15 group-hover:text-black/40 transition-colors duration-500">
                {step.number}
              </span>
              <div>
                <h2 className="font-['Instrument_Serif'] text-3xl sm:text-4xl text-black mb-3">
                  {step.title}
                </h2>
                <p className="text-base sm:text-lg leading-relaxed text-black/55 max-w-xl">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA at the bottom */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center pt-20"
        >
          <p className="font-['Instrument_Serif'] text-2xl sm:text-3xl text-black/80 mb-8">
            Ready to start yours?
          </p>
          <MagneticButton intensity={0.2}>
            <button className="rounded-full px-14 py-5 text-base bg-black font-medium text-white hover:scale-[1.03] transition-transform shadow-xl cursor-pointer">
              Get in Touch
            </button>
          </MagneticButton>
        </motion.div>
      </section>
    </div>
  );
}