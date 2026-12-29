<script lang="ts">
  import type { SVGAttributes } from 'svelte/elements';

  interface Props extends SVGAttributes<SVGSVGElement> {
    variant?: 'left' | 'center' | 'right';
  }

  let { variant = 'center', class: className, ...rest }: Props = $props();
</script>

<svg
  width="32"
  height="32"
  viewBox="0 0 32 32"
  fill="none"
  aria-hidden="true"
  class={className}
  {...rest}
>
  {#if variant === 'left'}
    <ellipse
      cx="12.5"
      cy="19.5"
      rx="4.2"
      ry="2.2"
      transform="rotate(20 12.5 19.5)"
      class="fill-on-surface/15 dark:fill-primary/20"
    />
    <ellipse
      cx="16"
      cy="20"
      rx="2.6"
      ry="1.6"
      class="fill-on-surface/20 dark:fill-primary/30"
    />
    <ellipse cx="16" cy="20" rx="1.4" ry="0.9" class="fill-on-surface dark:fill-on-primary" />
    <path
      d="M12.2 17.4L16 20"
      class="stroke-on-surface dark:stroke-on-primary"
      stroke-width="2"
      stroke-linecap="round"
    />
    <ellipse
      cx="11.5"
      cy="16.8"
      rx="2.8"
      ry="4.6"
      transform="rotate(35 11.5 16.8)"
      class="fill-on-primary-container stroke-on-surface dark:fill-primary dark:stroke-on-primary"
      stroke-width="1.6"
    />
    <path
      d="M6.4 16.2L10.6 19.1L12.9 15.6L8.7 12.7Z"
      class="fill-on-primary-container dark:fill-primary"
    />
    <path
      d="M6.6 16.3L10.6 19.1M8.7 12.7L12.7 15.5"
      class="stroke-on-surface dark:stroke-on-primary"
      stroke-width="1.6"
      stroke-linecap="round"
    />
    <ellipse
      cx="6.8"
      cy="13.2"
      rx="3.8"
      ry="6"
      transform="rotate(35 6.8 13.2)"
      class="fill-on-primary-container stroke-on-surface dark:fill-primary dark:stroke-on-primary"
      stroke-width="1.8"
    />
    <path
      d="M5.1 10.6C6.1 9.9 7.3 10.2 8.2 11"
      class="stroke-on-surface/30 dark:stroke-on-primary/30"
      stroke-width="1.3"
      stroke-linecap="round"
    />
  {:else if variant === 'right'}
    <ellipse
      cx="19.5"
      cy="19.5"
      rx="4.2"
      ry="2.2"
      transform="rotate(-20 19.5 19.5)"
      class="fill-on-surface/15 dark:fill-primary/20"
    />
    <ellipse
      cx="16"
      cy="20"
      rx="2.6"
      ry="1.6"
      class="fill-on-surface/20 dark:fill-primary/30"
    />
    <ellipse cx="16" cy="20" rx="1.4" ry="0.9" class="fill-on-surface dark:fill-on-primary" />
    <path
      d="M19.8 17.4L16 20"
      class="stroke-on-surface dark:stroke-on-primary"
      stroke-width="2"
      stroke-linecap="round"
    />
    <ellipse
      cx="20.5"
      cy="16.8"
      rx="2.8"
      ry="4.6"
      transform="rotate(-35 20.5 16.8)"
      class="fill-on-primary-container stroke-on-surface dark:fill-primary dark:stroke-on-primary"
      stroke-width="1.6"
    />
    <path
      d="M25.6 16.2L21.4 19.1L19.1 15.6L23.3 12.7Z"
      class="fill-on-primary-container dark:fill-primary"
    />
    <path
      d="M25.4 16.3L21.4 19.1M23.3 12.7L19.3 15.5"
      class="stroke-on-surface dark:stroke-on-primary"
      stroke-width="1.6"
      stroke-linecap="round"
    />
    <ellipse
      cx="25.2"
      cy="13.2"
      rx="3.8"
      ry="6"
      transform="rotate(-35 25.2 13.2)"
      class="fill-on-primary-container stroke-on-surface dark:fill-primary dark:stroke-on-primary"
      stroke-width="1.8"
    />
    <path
      d="M26.9 10.6C25.9 9.9 24.7 10.2 23.8 11"
      class="stroke-on-surface/30 dark:stroke-on-primary/30"
      stroke-width="1.3"
      stroke-linecap="round"
    />
  {:else}
    <ellipse
      cx="16"
      cy="21"
      rx="5.5"
      ry="3.2"
      class="fill-on-surface/15 dark:fill-primary/20"
    />
    <ellipse
      cx="16"
      cy="20"
      rx="2.6"
      ry="1.6"
      class="fill-on-surface/20 dark:fill-primary/30"
    />
    <ellipse
      cx="16"
      cy="16.5"
      rx="4.4"
      ry="2.8"
      class="fill-on-primary-container stroke-on-surface dark:fill-primary dark:stroke-on-primary"
      stroke-width="1.6"
    />
    <rect
      x="13.8"
      y="12.5"
      width="4.4"
      height="4"
      class="fill-on-primary-container dark:fill-primary"
    />
    <path
      d="M13.8 12.5V16.5M18.2 12.5V16.5"
      class="stroke-on-surface dark:stroke-on-primary"
      stroke-width="1.6"
      stroke-linecap="round"
    />
    <ellipse
      cx="16"
      cy="11.5"
      rx="6.2"
      ry="4.2"
      class="fill-on-primary-container stroke-on-surface dark:fill-primary dark:stroke-on-primary"
      stroke-width="1.8"
    />
    <path
      d="M12.5 9.8C13.8 9.0 15.6 9.0 17.2 9.4"
      class="stroke-on-surface/30 dark:stroke-on-primary/30"
      stroke-width="1.3"
      stroke-linecap="round"
    />
  {/if}
</svg>
