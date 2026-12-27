import React from 'react';
import { motion } from 'framer-motion';
import {
  createStaggerContainer,
  fadeInUpSubtleVariants,
  fadeInUpVariants,
} from './motionVariants';

interface StaggerContainerProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
  delayChildren?: number;
  viewportMargin?: string;
  once?: boolean;
}

export const StaggerContainer: React.FC<StaggerContainerProps> = ({
  children,
  className = '',
  staggerDelay = 0.09,
  delayChildren = 0.03,
  viewportMargin = '-24px 0px -24px 0px',
  once = true,
}) => {
  return (
    <motion.div
      variants={createStaggerContainer(staggerDelay, delayChildren)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 'some', margin: viewportMargin }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface FadeInUpItemProps {
  children: React.ReactNode;
  className?: string;
  subtle?: boolean;
  as?: 'div' | 'p' | 'h2' | 'h3' | 'h4' | 'span' | 'li' | 'blockquote';
}

export const FadeInUpItem: React.FC<FadeInUpItemProps> = ({
  children,
  className = '',
  subtle = false,
  as = 'div',
}) => {
  const Component = motion[as] as typeof motion.div;
  return (
    <Component
      variants={subtle ? fadeInUpSubtleVariants : fadeInUpVariants}
      className={className}
    >
      {children}
    </Component>
  );
};
