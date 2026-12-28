<script lang="ts">
  import ReadingProgress from '#lib/components/layout/ReadingProgress.svelte';
  import {
    ABOUT_CONTENT,
    ABOUT_CORE_STACK,
    ABOUT_FACTS,
    DETAILED_EXPERIENCE,
  } from '#lib/data/about';
  import { SITE_PROFILE } from '#lib/data/site';

  import AboutExperienceSection from './AboutExperienceSection.svelte';
  import AboutHeroSection from './AboutHeroSection.svelte';
  import ContactSection from './ContactSection.svelte';
</script>

<ReadingProgress />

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
/>
