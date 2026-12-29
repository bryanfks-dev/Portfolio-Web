<script lang="ts">
  let progress = $state(0);

  $effect(() => {
    const updateProgress = () => {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) {
        progress = 100;
        return;
      }
      const pct = (window.scrollY / maxScroll) * 100;
      progress = Math.min(100, Math.max(0, pct));
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  });
</script>

<div
  class="bg-light-outline-variant/25 pointer-events-none fixed inset-x-0 top-0 z-50 h-1"
  aria-hidden="true"
>
  <div
    class="bg-light-primary h-full transition-[width] duration-75 ease-out"
    style:width="{progress}%"
  ></div>
</div>
