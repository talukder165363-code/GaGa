import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface StatCardProps {
  value: string;
  label: string;
  suffix?: string;
  delay?: number;
}

export default function StatCard({ value, label, suffix = '', delay = 0 }: StatCardProps) {
  const [displayValue, setDisplayValue] = useState('0');
  const numericValue = parseFloat(value.replace(/[^0-9.]/g, ''));
  const hasPrefix = value.startsWith('<');

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = numericValue / steps;
    let current = 0;
    let step = 0;

    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        step++;
        current = Math.min(increment * step, numericValue);
        
        if (value.includes('.')) {
          setDisplayValue(current.toFixed(1));
        } else {
          setDisplayValue(Math.floor(current).toString());
        }

        if (step >= steps) {
          clearInterval(interval);
          setDisplayValue(value.replace(/[^0-9.<]/g, ''));
        }
      }, duration / steps);

      return () => clearInterval(interval);
    }, delay);

    return () => clearTimeout(timer);
  }, [numericValue, value, delay]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: delay / 1000 }}
      whileHover={{ scale: 1.02, y: -2 }}
      className="glass rounded-2xl p-6 text-center cursor-default group"
    >
      <p className="text-3xl md:text-4xl font-bold gradient-text mb-1">
        {hasPrefix && '<'}{displayValue}{suffix}
      </p>
      <p className="text-xs uppercase tracking-wider text-white/40 font-medium">{label}</p>
    </motion.div>
  );
}
