<script lang="ts">
  import * as Card from '#lib/components/ui/card';
  import { TapeAccent } from '#lib/components/ui/tape-accent';

  import type { ContactSuperForm } from '../../_schemas/contact-schema';
  import ContactForm from './contact-form.svelte';

  interface Props {
    contactForm: ContactSuperForm;
  }

  let { contactForm }: Props = $props();
</script>

<Card.Root
  class="ease-surface-enter filter-[drop-shadow(5px_5px_0px_rgba(var(--shadow-tint),0.15))] transition-transform duration-240 hover:rotate-0 md:rotate-[0.5deg] dark:filter-[drop-shadow(5px_5px_0px_rgba(var(--shadow-tint),0.24))]"
  surfaceClass="p-6 pt-7"
>
  {#snippet accent()}
    <TapeAccent class="-top-2.5 left-8 z-20 h-4 w-16 -rotate-6" />
    <TapeAccent class="-top-2.5 right-8 z-20 h-4 w-16 rotate-6" />
  {/snippet}

  <Card.Content>
    <ContactForm {contactForm} />
  </Card.Content>
</Card.Root>
