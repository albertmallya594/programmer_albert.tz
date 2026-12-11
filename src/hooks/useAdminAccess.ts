import { useEffect } from 'react';

interface UseAdminAccessProps {
  onAdminAccess: () => void;
}

export function useAdminAccess({ onAdminAccess }: UseAdminAccessProps) {
  useEffect(() => {
    let keySequence = '';

    const handleKeyPress = (event: KeyboardEvent) => {
      // Detect the keyboard shortcut: Alt + Shift + A
      if (event.altKey && event.shiftKey && event.code === 'KeyA') {
        event.preventDefault();
        onAdminAccess();
        return;
      }

      // Alternative: Secret code "ADMIN" typed quickly (within 5 seconds)
      keySequence += event.key.toUpperCase();

      if (keySequence.length > 5) {
        keySequence = keySequence.slice(-5);
      }

      if (keySequence === 'ADMIN') {
        keySequence = '';
        onAdminAccess();
      }

      // Reset after 5 seconds of inactivity
      setTimeout(() => {
        keySequence = '';
      }, 5000);
    };

    window.addEventListener('keydown', handleKeyPress);

    return () => {
      window.removeEventListener('keydown', handleKeyPress);
    };
  }, [onAdminAccess]);
}
