'use client';

import { useEffect } from 'react';

const selector = '.sd-rise, .sd-rise-soft, .sd-mask';

export function ScrollReveal() {
  useEffect(() => {
    if (
      CSS.supports('(animation-timeline: view()) and (animation-range: entry 0% entry 100%)') ||
      matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined'
    ) return;

    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        target.classList.add('is-visible');
        observer.unobserve(target);
      }
    }, { threshold: 0.1 });

    const watch = (root: ParentNode) => {
      if (root instanceof Element && root.matches(selector)) observer.observe(root);
      root.querySelectorAll(selector).forEach((element) => observer.observe(element));
    };

    watch(document);
    const mutations = new MutationObserver((records) => {
      for (const { addedNodes } of records) {
        for (const node of Array.from(addedNodes)) {
          if (node instanceof Element) watch(node);
        }
      }
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutations.disconnect();
      observer.disconnect();
    };
  }, []);

  return null;
}
