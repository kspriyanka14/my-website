'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface Tab {
  id: string;
  label: string;
}

interface TabSelectorProps {
  tabs: Tab[];
  activeId: string;
  onSelect: (id: string) => void;
  sectionId: string;
}

/**
 * TabSelector
 *
 * Underline-style animated tab selector for case study sections.
 * Uses Framer Motion layoutId for a spring-animated underline that slides
 * between the active tab. Horizontal scroll on overflow (no wrapping).
 */
export default function TabSelector({ tabs, activeId, onSelect, sectionId }: TabSelectorProps) {
  return (
    <div
      className="flex gap-1 overflow-x-auto border-b border-gray-200 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
      role="tablist"
      aria-label={`${sectionId} filter tabs`}
    >
      {tabs.map((tab) => {
        const isActive = tab.id === activeId;

        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelect(tab.id)}
            className={cn(
              'relative shrink-0 px-4 pb-2.5 pt-1 text-lg font-semibold transition-colors',
              'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500',
              'sm:text-xl',
              isActive ? 'text-teal-700' : 'text-gray-500 hover:text-gray-700'
            )}
          >
            {tab.label}
            {isActive && (
              <motion.div
                layoutId={`tab-underline-${sectionId}`}
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-teal-gradient"
                transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
