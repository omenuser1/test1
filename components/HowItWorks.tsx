'use client';

import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { HiUserAdd, HiClipboardList, HiCheckCircle, HiChartBar } from 'react-icons/hi';

const steps = [
  {
    number: 1,
    title: 'Sign Up & Setup',
    description: 'Create your account and configure your university settings in minutes. Import students and courses seamlessly.',
    icon: HiUserAdd,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    number: 2,
    title: 'Submit Absence',
    description: 'Students easily report absences through the intuitive interface. Upload supporting documents and select reasons.',
    icon: HiClipboardList,
    color: 'from-purple-500 to-pink-500',
  },
  {
    number: 3,
    title: 'Review & Approve',
    description: 'Faculty members review requests, validate documentation, and approve or reject with one click.',
    icon: HiCheckCircle,
    color: 'from-green-500 to-emerald-500',
  },
  {
    number: 4,
    title: 'Track & Analyze',
    description: 'Monitor attendance patterns, generate reports, and gain insights into student behavior and trends.',
    icon: HiChartBar,
    color: 'from-orange-500 to-red-500',
  },
];

const HowItWorks = () => {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section className="py-20 md:py-32 bg-gradient-to-br from-gray-50 to-indigo-50/30" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              How It Works
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get started in four simple steps and transform your attendance management
          </p>
        </motion.div>

        <div className="relative">
          {/* Connection line for desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-blue-200 via-purple-200 to-orange-200 transform -translate-y-1/2" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative"
              >
                <div className="flex flex-col items-center text-center">
                  {/* Number badge */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 10 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                    className={`relative z-10 w-20 h-20 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center mb-6 shadow-lg`}
                  >
                    <span className="text-3xl font-bold text-white">{step.number}</span>
                  </motion.div>

                  {/* Icon */}
                  <motion.div
                    whileHover={{ scale: 1.15, y: -5 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-4 shadow-lg`}
                  >
                    <step.icon className="w-8 h-8 text-white" />
                  </motion.div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold mb-3 text-gray-900">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>

                  {/* Animated arrow for mobile */}
                  {index < steps.length - 1 && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={isInView ? { opacity: 1, y: [0, 10, 0] } : { opacity: 0 }}
                      transition={{
                        opacity: { duration: 0.6, delay: index * 0.2 + 0.3 },
                        y: { duration: 1.5, repeat: Infinity, ease: 'easeInOut' },
                      }}
                      className="lg:hidden mt-8"
                    >
                      <svg className="w-8 h-8 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                      </svg>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <motion.button
            whileHover={{
              scale: 1.05,
              boxShadow: '0 20px 40px rgba(99, 102, 241, 0.4)',
            }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-full shadow-xl hover:shadow-2xl transition-all"
          >
            Get Started Now
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;
