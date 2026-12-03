import React, { useEffect, useRef, useState } from 'react';
import { motion, useAnimation, useMotionValue, useSpring, AnimationControls } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Github, Linkedin, Twitter, BookOpen, ArrowRight, ChevronDown } from 'lucide-react';

// Reusable SocialLink component to handle motion value and spring
interface SocialLinkProps {
  link: { icon: JSX.Element; url: string; label: string };
  index: number;
  controls: AnimationControls;
}

const SocialLink = ({ link, index, controls }: SocialLinkProps) => {
  const y = useMotionValue(0);
  const ySpring = useSpring(y, { stiffness: 300, damping: 20 });

  const handleHoverStart = () => {
    y.set(-5);
    setTimeout(() => y.set(0), 100);
    setTimeout(() => y.set(-3), 200);
    setTimeout(() => y.set(0), 300);
  };

  return (
    <motion.a
      custom={index}
      initial={{ opacity: 0, y: 20 }}
      animate={controls}
      style={{ y: ySpring }}
      onHoverStart={handleHoverStart}
      onHoverEnd={() => y.set(0)}
      onClick={(e) => {
        y.set(0);
        e.currentTarget.blur();
      }}
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="p-2 bg-white dark:bg-gray-800 rounded-full shadow-md text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-600"
      aria-label={link.label}
    >
      {link.icon}
    </motion.a>
  );
};

const HomePage = () => {
  const controls = useAnimation();
  const [isResumeMenuOpen, setIsResumeMenuOpen] = useState(false);
  const resumeMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    controls.start((i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1 + 0.3 },
    }));
  }, [controls]);

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      if (resumeMenuRef.current && !resumeMenuRef.current.contains(event.target as Node)) {
        setIsResumeMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsResumeMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const socialLinks = [
    { icon: <Github size={20} />, url: 'https://github.com/mashrufmohd', label: 'GitHub' },
    { icon: <Linkedin size={20} />, url: 'https://www.linkedin.com/in/mohammad-mashruf', label: 'LinkedIn' },
    { icon: <Twitter size={20} />, url: 'https://x.com/Mashruf1475501', label: 'Twitter' },
    { icon: <BookOpen size={20} />, url: 'https://takeuforward.org/profile/mashruf', label: 'TakeUForward' },
  ];

  const resumeOptions = [
    {
      title: 'Full-Stack / SDE Resume',
      subtitle: 'React, Node.js, C++, System Design',
      href: '/Mohd_Mashruf_SDE_Resume.pdf',
    },
    {
      title: 'AI/ML & Data Science Resume',
      subtitle: 'Python, ML Regression, Data Analysis',
      href: '/Mohd_Mashruf_Data_Science_Resume.pdf',
    },
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="min-h-[90vh] flex items-center">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-[clamp(2.5rem,7vw,5rem)] font-black leading-[0.92] tracking-[-0.06em] mb-6 max-w-[12ch]"
              >
                <span className="block text-gray-900 dark:text-white">Hi, I&apos;m</span>
                <span className="block text-primary-600 dark:text-primary-400">Mohd Mashruf</span>
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                  className="block mt-2 text-gray-900 dark:text-white"
                >
                  Full-Stack Developer
                </motion.span>
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6, duration: 0.5 }}
                  className="block mt-2 text-primary-600 dark:text-primary-400"
                >
                  AI/ML Enthusiast
                </motion.span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="text-base sm:text-lg text-gray-700 dark:text-gray-300 mb-8 max-w-xl leading-relaxed"
              >
                I’m a developer with a strong foundation in Python, data analysis, AI-powered application development, backend engineering, and modern web technologies. I enjoy building practical software, working with data, and turning ideas into usable products, dashboards, and AI workflows.
              </motion.p>

              <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  className="w-full sm:w-auto"
                >
                  <Link to="/contact" className="btn btn-outline w-full sm:w-auto justify-center">
                    Hire Me
                    <ArrowRight size={18} className="ml-2" />
                  </Link>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                  className="relative w-full sm:w-auto"
                  ref={resumeMenuRef}
                >
                  <button
                    type="button"
                    onClick={() => setIsResumeMenuOpen((open) => !open)}
                    aria-haspopup="menu"
                    aria-expanded={isResumeMenuOpen}
                    className="btn btn-outline w-full sm:w-auto justify-center border-[#38BDF8] text-[#38BDF8] hover:bg-[#38BDF8]/10 dark:hover:bg-[#38BDF8]/10 focus:ring-[#38BDF8] no-underline"
                  >
                    My Resume
                    <ChevronDown
                      size={18}
                      className={`ml-2 transition-transform duration-200 ${isResumeMenuOpen ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>

                  {isResumeMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -6, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.16 }}
                      role="menu"
                      className="absolute z-50 left-0 mt-2 w-[calc(100vw-2rem)] sm:w-72 overflow-hidden rounded-xl border border-[#38BDF8]/60 bg-slate-950 shadow-2xl shadow-slate-950/40"
                    >
                      {resumeOptions.map((resume) => (
                        <a
                          key={resume.href}
                          href={resume.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          role="menuitem"
                          onClick={() => setIsResumeMenuOpen(false)}
                          className="block border-b border-slate-800 px-4 py-3 text-slate-100 no-underline transition-colors duration-200 last:border-b-0 hover:bg-[#38BDF8]/10 focus:bg-[#38BDF8]/10 focus:outline-none"
                        >
                          <span className="block text-sm font-semibold text-[#38BDF8]">{resume.title}</span>
                          <span className="mt-0.5 block text-xs text-slate-400">{resume.subtitle}</span>
                        </a>
                      ))}
                    </motion.div>
                  )}
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="mt-8"
              >
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                  Connect with me:
                </p>
                <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                  {socialLinks.map((link, index) => (
                    <SocialLink
                      key={index}
                      link={link}
                      index={index}
                      controls={controls}
                    />
                  ))}
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="flex justify-center -mt-4 lg:-mt-8"
            >
              <div className="relative w-full max-w-[18rem] sm:max-w-[20rem]">
                <div className="aspect-square w-full rounded-full overflow-hidden border-4 border-white dark:border-gray-800 shadow-xl bg-gray-200 dark:bg-gray-700">
                  <img
                    src="/image/linkedin_profile.png"
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;