import { useEffect } from 'react';

const MOBILE_BREAKPOINT = '(max-width: 900px)';

function useMobileScrollLock(isOpen: boolean) {
  useEffect(() => {
    const mediaQuery = window.matchMedia(MOBILE_BREAKPOINT);
    const previousOverflow = document.body.style.overflow;

    function updateScrollLock() {
      document.body.style.overflow = isOpen && mediaQuery.matches ? 'hidden' : previousOverflow;
    }

    updateScrollLock();
    mediaQuery.addEventListener('change', updateScrollLock);

    return () => {
      mediaQuery.removeEventListener('change', updateScrollLock);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);
}

export { useMobileScrollLock };
