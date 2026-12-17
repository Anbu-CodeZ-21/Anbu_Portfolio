import { useEffect, useState } from 'react';

export function checkWebGLSupport() {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2') ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl');
    return Boolean(gl);
  } catch {
    return false;
  }
}

export function useSceneCapabilities() {
  const [capabilities, setCapabilities] = useState({
    webgl: false,
    isMobile: false,
    reducedMotion: false,
    ready: false,
  });

  useEffect(() => {
    const mediaMobile = window.matchMedia('(max-width: 767px)');
    const mediaMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const webgl = checkWebGLSupport();

    const update = () => {
      setCapabilities({
        webgl,
        isMobile: mediaMobile.matches,
        reducedMotion: mediaMotion.matches,
        ready: true,
      });
    };

    update();
    mediaMobile.addEventListener('change', update);
    mediaMotion.addEventListener('change', update);
    return () => {
      mediaMobile.removeEventListener('change', update);
      mediaMotion.removeEventListener('change', update);
    };
  }, []);

  return capabilities;
}
