'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  threshold?: number;
  rootMargin?: string;
  className?: string;
  once?: boolean;
}

export function ScrollReveal({
  children,
  delay = 0,
  threshold = 0.1,
  rootMargin = '0px 0px -50px 0px',
  className = '',
  once = true,
}: ScrollRevealProps) {
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
          if (once) observer.unobserve(element);
        } else if (!once) {
          setIsVisible(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [delay, threshold, rootMargin, once]);

  return (
    <div
      ref={elementRef}
      className={`${className} ${isVisible ? 'animate-slide-up' : 'opacity-0 translate-y-8'}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export function StaggeredReveal({
  children,
  staggerDelay = 100,
  ...props
}: ScrollRevealProps & { staggerDelay?: number }) {
  const childrenArray = Array.isArray(children) ? children : [children];

  return (
    <div className={props.className}>
      {childrenArray.map((child, index) => (
        <ScrollReveal
          key={index}
          delay={index * staggerDelay}
          once={props.once}
          threshold={props.threshold}
          rootMargin={props.rootMargin}
        >
          {child}
        </ScrollReveal>
      ))}
    </div>
  );
}