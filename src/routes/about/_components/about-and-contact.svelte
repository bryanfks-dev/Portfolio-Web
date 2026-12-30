<script lang="ts">
  import ReadingProgress from '#lib/components/layout/reading-progress.svelte';
  import {
    ABOUT_CONTENT,
    ABOUT_CORE_STACK,
    ABOUT_FACTS,
    DETAILED_EXPERIENCE,
  } from '#lib/data/about';
  import { SITE_PROFILE } from '#lib/data/site';

  import type { ContactSuperForm } from '../_schemas/contact-schema';
  import { ContactSection } from './contact';
  import { AboutExperienceSection } from './experience';
  import { AboutHeroSection } from './hero';

  interface Props {
    contactForm: ContactSuperForm;
  }

  let { contactForm }: Props = $props();
</script>

<ReadingProgress />

<div class="animate-page-enter flex flex-1 flex-col">
  <AboutHeroSection
  portrait={SITE_PROFILE.portrait}
  portraitAlt={SITE_PROFILE.portraitAlt}
  title={ABOUT_CONTENT.title}
  lead={ABOUT_CONTENT.lead}
  philosophy={ABOUT_CONTENT.philosophy}
  facts={ABOUT_FACTS}
  coreStack={ABOUT_CORE_STACK}
/>

<AboutExperienceSection
  subtitle={ABOUT_CONTENT.experienceSubtitle}
  items={DETAILED_EXPERIENCE}
/>

<ContactSection
  title={ABOUT_CONTENT.contactTitle}
  description={ABOUT_CONTENT.contactDescription}
  email={SITE_PROFILE.email}
  {contactForm}
/>
</div>
