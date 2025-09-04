'use client';

import React from 'react';
import { useEffect } from 'react';

export function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // This attempts to disable the devtools by removing them from the DOM
    const disableDevtools = () => {
      const devtoolsEls = document.querySelectorAll('[data-nextjs-devtools]');
      devtoolsEls.forEach(el => el.remove());
      
      // Also try to remove any style elements that might be related to devtools
      const styleEls = document.querySelectorAll('style[data-next-devtools]');
      styleEls.forEach(el => el.remove());
    };

    disableDevtools();
    
    // Run it again after a short delay to catch any that might be added later
    const timer = setTimeout(disableDevtools, 500);
    
    return () => clearTimeout(timer);
  }, []);

  return <>{children}</>;
}
