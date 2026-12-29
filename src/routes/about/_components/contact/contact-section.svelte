<script lang="ts">
  import { HighlightedText } from '#lib/components/ui/highlighted-text';
  import { SketchMark } from '#lib/components/ui/sketch-mark';

  import type { ContactSuperForm } from '../../_schemas/contact-schema';
  import ContactFormCard from './contact-form-card.svelte';
  import DirectEmailCard from './direct-email-card.svelte';

  interface Props {
    title: string;
    description: string;
    email: string;
    contactForm: ContactSuperForm;
  }

  let { title, description, email, contactForm }: Props = $props();

  const titleParts = $derived.by(() => {
    const marker = 'touch';
    const index = title.indexOf(marker);
    if (index === -1) {
      return { before: title, underlined: '', after: '' };
    }

    return {
      before: title.slice(0, index),
      underlined: marker,
      after: title.slice(index + marker.length),
    };
  });
</script>

<section
  id="contact"
  class="px-gutter-lg lg:px-page-margin max-w-page mx-auto w-full py-12 lg:py-16"
>
  <div class="gap-gutter-xl grid grid-cols-1 items-start lg:grid-cols-12">
    <div class="gap-gutter-md flex flex-col lg:col-span-5">
      <h2
        class="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface"
      >
        {titleParts.before}{#if titleParts.underlined}
          <HighlightedText variant="squiggle">
            {titleParts.underlined}
          </HighlightedText>
        {/if}{titleParts.after}<SketchMark
          variant="exclamation"
          class="ml-1 -translate-y-0.5"
        />
      </h2>
      <p class="font-body text-body-md text-on-surface-variant text-pretty">
        {description}
      </p>

      <DirectEmailCard {email} />
    </div>

    <div class="lg:col-span-7">
      <ContactFormCard {contactForm} />
    </div>
  </div>
</section>
