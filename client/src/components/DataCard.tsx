import React from 'react';
import { motion } from 'framer-motion';
import { BoxIcon } from 'lucide-react';
interface DataCardProps {
  title: string;
  value: string | number;
  icon: BoxIcon;
  trend?: {
    value: string;
    isPositive: boolean;
  };
  delay?: number;
}
export function DataCard({
  title,
  value,
  icon: Icon,
  trend,
  delay = 0
}: DataCardProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20
      }}
      animate={{
        opacity: 1,
        y: 0
      }}
      transition={{
        delay,
        duration: 0.4,
        ease: 'easeOut'
      }}
      className="apple-card p-6 flex flex-col justify-between h-full hover:shadow-apple-hover transition-shadow duration-300">
      
      <div className="flex justify-between items-start mb-4">
        <div className="p-3 bg-alice rounded-2xl">
          <Icon className="w-6 h-6 text-primary" />
        </div>
        {trend &&
        <span
          className={`text-sm font-medium px-2.5 py-1 rounded-full ${trend.isPositive ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
          
            {trend.isPositive ? '+' : '-'}
            {trend.value}
          </span>
        }
      </div>

      <div>
        <h3 className="text-text-muted text-sm font-medium mb-1">{title}</h3>
        <p className="text-3xl font-bold text-primary tracking-tight">
          {value}
        </p>
      </div>
    </motion.div>);

}