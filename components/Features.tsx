'use client';

import { motion, Variants } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { HiCheckCircle, HiClock, HiChartBar, HiBell, HiShieldCheck, HiLightningBolt } from 'react-icons/hi';

const features = [
  {
    icon: HiCheckCircle,
    title: 'Easy Absence Tracking',
    description: 'Intuitive interface for students to report absences with just a few clicks. Upload documents and get instant confirmation.',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    icon: HiClock,
    title: 'Real-time Updates',
    description: 'Get instant notifications when absence requests are submitted, approved, or need attention.',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    icon: HiChartBar,
    title: 'Comprehensive Analytics',
    description: 'Powerful dashboard with insights into absence patterns, trends, and student attendance metrics.',
    gradient: 'from-orange-500 to-red-500',
  },
  {
    icon: HiBell,
    title: 'Smart Notifications',
    description: 'Automated reminders for upcoming classes, pending requests, and important attendance updates.',
    gradient: 'from-green-500 to-emerald-500',
  },
  {
    icon: HiShieldCheck,
    title: 'Secure & Compliant',
    description: 'Enterprise-grade security with GDPR compliance. Your data is encrypted and protected.',
    gradient: 'from-indigo-500 to-purple-500',
  },
  {
    icon: HiLightningBolt,
    title: 'Lightning Fast',
    description: 'Optimized performance ensures smooth experience even with thousands of students and records.',
    gradient: 'from-yellow-500 to-orange-500',
  },
];

const Features = () => {
  const { ref, isInView } = useScrollAnimation();

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section className="py-20 md:py-32 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Powerful Features
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Everything you need to manage student absences efficiently and effectively
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="group relative"
            >
              <div className="h-full p-8 rounded-2xl bg-white border-2 border-gray-100 hover:border-transparent hover:shadow-2xl transition-all duration-300">
                {/* Gradient background on hover */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                
                <div className="relative">
                  {/* Icon with animated background */}
                  <div className="relative mb-6">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                      className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${feature.gradient}`}
                    >
                      <feature.icon className="w-8 h-8 text-white" />
                    </motion.div>
                  </div>

                  <h3 className="text-2xl font-bold mb-4 text-gray-900 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-indigo-600 group-hover:to-purple-600 group-hover:bg-clip-text transition-all">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
