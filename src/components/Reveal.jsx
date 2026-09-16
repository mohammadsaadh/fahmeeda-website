import { useEffect, useRef, useState } from 'react';

/**
 * Wraps children in a div that fades/slides into view on scroll, mirroring
 * the original site's `.reveal` IntersectionObserver behaviour. Respects
 * prefers-reduced-motion implicitly via the CSS transition (see index.css).
 */
export default function Reveal({ as: Tag = 'div', className = '', delay, children, ...rest }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (!('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const delayClass = delay ? ` reveal-delay-${delay}` : '';

  return (
    <Tag ref={ref} className={`reveal${visible ? ' visible' : ''}${delayClass} ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
