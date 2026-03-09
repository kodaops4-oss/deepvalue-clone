"use client";

import AnimatedSection from "./AnimatedSection";

interface SectionContainerProps {
  id?: string;
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
}

export default function SectionContainer({ id, title, subtitle, children, className = "" }: SectionContainerProps) {
  return (
    <section id={id} className={`py-16 px-4 sm:px-6 lg:px-8 ${className}`}>
      <div className="max-w-7xl mx-auto">
        {title && (
          <AnimatedSection>
            <div className="mb-10">
              <h2 className="text-3xl font-bold text-white mb-2">{title}</h2>
              {subtitle && <p className="text-muted text-lg">{subtitle}</p>}
              <div className="mt-3 h-1 w-16 bg-accent rounded-full" />
            </div>
          </AnimatedSection>
        )}
        <AnimatedSection delay={0.1}>{children}</AnimatedSection>
      </div>
    </section>
  );
}
