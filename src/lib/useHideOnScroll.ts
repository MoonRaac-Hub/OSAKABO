import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

/** Navigasi disembunyikan saat pengguna menggulir ke bawah, muncul lagi saat ke atas. */
export function useHideOnScroll() {
  const { pathname } = useLocation();
  const [state, setState] = useState({ hidden: false, scrolled: false });

  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const delta = y - last;
      const atBottom =
        window.innerHeight + y >= document.documentElement.scrollHeight - 48;

      setState((prev) => {
        let hidden = prev.hidden;
        if (y < 80 || atBottom) hidden = false;
        else if (delta > 6) hidden = true;
        else if (delta < -6) hidden = false;
        const scrolled = y > 24;
        return hidden === prev.hidden && scrolled === prev.scrolled
          ? prev
          : { hidden, scrolled };
      });
      if (Math.abs(delta) > 6) last = y;
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    setState({ hidden: false, scrolled: window.scrollY > 24 });
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return state;
}
