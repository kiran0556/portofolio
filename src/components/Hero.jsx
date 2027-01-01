import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Mail } from 'lucide-react';
import { EASE_EDITORIAL } from './MotionPrimitives';
import HomeBackground from './home/HomeBackground';
import ProfileFlipCard from './home/ProfileFlipCard';
import ProfileCardBackdrop from './home/ProfileCardBackdrop';

const ROLE_ITEMS = [
  {
    role: 'Full-Stack Developer',
    description: 'Turning ideas into functional web applications using the MERN stack.',
  },
  {
    role: 'Python Developer',
    description: 'Exploring Python and building practical solutions.',
  },
  {
    role: 'Data Science Enthusiast',
    description: 'Discovering meaningful insights through data analysis and visualization.',
  },
  {
    role: 'AI & Machine Learning Enthusiast',
    description: 'Exploring intelligent systems and machine learning solutions.',
  },
  {
    role: 'Problem Solver',
    description: 'Enjoying technical challenges and finding practical solutions.',
  },
  {
    role: 'Technical Trainer',
    description: 'Sharing knowledge and helping beginners develop their technical skills.',
  },
  {
    role: 'Aspiring Software Engineer',
    description: 'Preparing to contribute to innovative software products and engineering teams.',
  },
];

const HOME_HIGHLIGHTS = [
  { value: '300+', label: 'LeetCode DSA', accent: '#F26B38', bg: '#FDF2EC', border: '#F5CEBC' },
  { value: '4+', label: 'Live Projects', accent: '#167D83', bg: '#EBF6F6', border: '#BCE0E0' },
  { value: '15+', label: 'Students Mentored', accent: '#5B50D6', bg: '#F2F1FD', border: '#CBC7F7' },
];

export default function Hero({ onNavigate }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const currentItem = ROLE_ITEMS[roleIndex];

  useEffect(() => {
    const fullText = currentItem.role;
    let timer;

    if (!isDeleting && displayedText.length < fullText.length) {
      timer = window.setTimeout(() => {
        setDisplayedText(fullText.slice(0, displayedText.length + 1));
      }, 65);
    } else if (!isDeleting && displayedText.length === fullText.length) {
      timer = window.setTimeout(() => {
        setIsDeleting(true);
      }, 1700);
    } else if (isDeleting && displayedText.length > 0) {
      timer = window.setTimeout(() => {
        setDisplayedText(fullText.slice(0, displayedText.length - 1));
      }, 34);
    } else if (isDeleting && displayedText.length === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % ROLE_ITEMS.length);
    }

    return () => window.clearTimeout(timer);
  }, [displayedText, isDeleting, currentItem.role]);

  return (
    <section
      id="home"
      className="relative flex-1 w-full bg-cream-grid flex items-center py-8 sm:py-10 lg:py-6 overflow-hidden"
    >
      <HomeBackground />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* LEFT SIDE — Animated professional identity (NO name here) */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-softwhite border border-navy/12 shadow-sm mb-4"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orangebrand opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-orangebrand" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-navy font-semibold">
                Hello there!
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06, ease: EASE_EDITORIAL }}
            >
              <div className="font-display text-base sm:text-lg font-medium text-slatebrand mb-1">
                I&apos;m a
              </div>

              <h1 className="font-display text-[1.95rem] sm:text-5xl xl:text-[3.35rem] font-semibold leading-[1.12] tracking-[-0.025em] text-orangebrand min-h-[4.4rem] sm:min-h-[6.4rem] flex items-start justify-center lg:justify-start">
                <span>
                  {displayedText}
                  <span
                    aria-hidden="true"
                    className="typewriter-caret inline-block w-[3px] h-[0.92em] bg-orangebrand ml-1 align-[-0.1em]"
                  />
                </span>
              </h1>
            </motion.div>

            {/* Synchronized description */}
            <div className="mt-2 min-h-[3.2rem] max-w-xl mx-auto lg:mx-0">
              <AnimatePresence mode="wait">
                <motion.p
                  key={currentItem.role}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                  className="text-[15px] sm:text-[16.5px] text-navy/80 leading-relaxed"
                >
                  {currentItem.description}
                </motion.p>
              </AnimatePresence>
            </div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.14, ease: EASE_EDITORIAL }}
              className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-3.5"
            >
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-orangebrand text-softwhite text-sm font-semibold hover:bg-navy transition-colors shadow-sm"
              >
                <span>Explore My Projects</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-navy/25 bg-softwhite text-navy text-sm font-semibold hover:bg-navy hover:text-cream transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Get in Touch</span>
              </button>
            </motion.div>

            {/* Attractive Highlight Strip + Motto filling left space */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: EASE_EDITORIAL }}
              className="mt-7 max-w-lg mx-auto lg:mx-0"
            >
              <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                {HOME_HIGHLIGHTS.map((stat, idx) => (
                  <motion.div
                    key={stat.label}
                    whileHover={{ y: -3 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                    style={{
                      backgroundColor: stat.bg,
                      borderColor: stat.border,
                    }}
                    className="relative rounded-xl border px-3 py-3 text-center overflow-hidden shadow-sm"
                  >
                    <span
                      aria-hidden="true"
                      style={{ backgroundColor: stat.accent }}
                      className="absolute top-0 left-0 right-0 h-[3px]"
                    />
                    <div
                      style={{ color: stat.accent }}
                      className="font-display text-xl sm:text-2xl font-bold leading-none"
                    >
                      {stat.value}
                    </div>
                    <div className="mt-1 font-mono text-[9px] sm:text-[10px] uppercase tracking-wider text-navy/75 leading-tight">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-center lg:justify-start gap-2.5 font-mono text-[10.5px] uppercase tracking-[0.22em] text-slatebrand">
                <span className="w-5 h-[2px] bg-orangebrand" />
                <span>Build</span>
                <span className="text-orangebrand">•</span>
                <span>Learn</span>
                <span className="text-orangebrand">•</span>
                <span>Innovate</span>
              </div>
            </motion.div>
          </div>

          {/* RIGHT SIDE — Compact Interactive 3D Flipping Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.56, delay: 0.1, ease: EASE_EDITORIAL }}
            className="lg:col-span-5 relative flex items-center justify-center py-6 sm:py-8"
          >
            <ProfileCardBackdrop />
            <div className="relative z-10 w-full">
              <ProfileFlipCard />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
