import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// 入场动效的唯一入口：元素第一次进入视口时打一次 is-in，滚回去不重播。
// rootMargin 让元素进到视口中段再触发，避免「刚露头就动完」。
const RevealManager: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (!targets.length) return;

    if (typeof IntersectionObserver === 'undefined') {
      targets.forEach((node) => node.classList.add('is-in'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '-12% 0px -18% 0px', threshold: 0.12 },
    );

    targets.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
};

export default RevealManager;
