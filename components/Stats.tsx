'use client';

import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { useEffect, useRef } from 'react';
import { HiAcademicCap, HiUserGroup, HiCheckCircle, HiTrendingUp } from 'react-icons/hi';

const stats = [
  {
    icon: HiAcademicCap,
    value: 150,
    suffix: '+',
    label: 'Universities',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    icon: HiUserGroup,
    value: 50000,
    suffix: '+',
    label: 'Active Students',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    icon: HiCheckCircle,
    value: 95,
    suffix: '%',
    label: 'Approval Rate',
    gradient: 'from-green-500 to-emerald-500',
  },
  {
    icon: HiTrendingUp,
    value: 99.9,
    suffix: '%',
    label: 'Uptime',
    gradient: 'from-orange-500 to-red-500',
  },
];

const Counter = ({ value, suffix, isInView }: { value: number; suffix: string; isInView: boolean }) => {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => {
    if (value >= 1000) {
      return (latest / 1000).toFixed(0) + 'k';
    }
    return latest.toFixed(value % 1 === 0 ? 0 : 1);
  });
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (isInView && !hasAnimated.current) {
      hasAnimated.current = true;
      const controls = animate(count, value, {
        duration: 2,
        ease: 'easeOut',
      });
      return controls.stop;
    }
  }, [isInView, count, value]);

  return (
    <div className="flex items-baseline gap-1">
      <motion.span className="text-5xl md:text-6xl font-bold">
        {rounded}
      </motion.span>
      <span className="text-3xl md:text-4xl font-bold">{suffix}</span>
    </div>
  );
};

const Stats = () => {
  const { ref, isInView } = useScrollAnimation();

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
              Trusted Worldwide
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join thousands of institutions using Justifly to streamline attendance management
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="relative group"
            >
              <div className="relative p-8 rounded-2xl bg-gradient-to-br from-gray-50 to-white border-2 border-gray-100 hover:border-transparent hover:shadow-2xl transition-all duration-300">
                {/* Gradient background on hover */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                
                <div className="relative flex flex-col items-center text-center">
                  {/* Icon */}
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                    className={`mb-4 p-4 rounded-2xl bg-gradient-to-br ${stat.gradient}`}
                  >
                    <stat.icon className="w-8 h-8 text-white" />
                  </motion.div>

                  {/* Counter */}
                  <div className={`mb-2 bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent`}>
                    <Counter value={stat.value} suffix={stat.suffix} isInView={isInView} />
                  </div>

                  {/* Label */}
                  <p className="text-lg font-semibold text-gray-700">
                    {stat.label}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
