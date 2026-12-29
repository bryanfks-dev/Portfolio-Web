import { cubicOut } from 'svelte/easing';
import { crossfade } from 'svelte/transition';

export const createNavIndicatorCrossfade = (): ReturnType<typeof crossfade> => {
  return crossfade({
    duration: 240,
    easing: cubicOut,
    fallback: (node) => {
      const style = getComputedStyle(node);
      const transform = style.transform === 'none' ? '' : style.transform;

      return {
        duration: 180,
        easing: cubicOut,
        css: (t) => `
          transform: ${transform} scale(${0.9 + 0.1 * t});
          opacity: ${t};
        `,
      };
    },
  });
};
