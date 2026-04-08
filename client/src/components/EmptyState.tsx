import React from 'react';
import { motion } from 'framer-motion';
import { BoxIcon } from 'lucide-react';
interface EmptyStateProps {
  icon: BoxIcon;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}
export function EmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  onAction
}: EmptyStateProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 10
      }}
      animate={{
        opacity: 1,
        y: 0
      }}
      className="flex flex-col items-center justify-center p-12 text-center h-full min-h-[300px]">
      
      <div className="w-20 h-20 bg-alice rounded-full flex items-center justify-center mb-6 shadow-sm">
        <Icon className="w-10 h-10 text-primary opacity-80" strokeWidth={1.5} />
      </div>
      <h3 className="text-xl font-semibold text-primary mb-2">{title}</h3>
      <p className="text-text-muted max-w-sm mb-8 leading-relaxed">
        {description}
      </p>
      {actionLabel && onAction &&
      <button onClick={onAction} className="apple-btn-primary">
          {actionLabel}
        </button>
      }
    </motion.div>);

}