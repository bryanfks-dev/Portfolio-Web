<script lang="ts">
  import ReadingProgress from '#lib/components/layout/reading-progress.svelte';
  import {
    ABOUT_BIO,
    ABOUT_FACTS,
    ABOUT_HIGHLIGHTS,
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
    hoverPortraits={SITE_PROFILE.hoverPortraits}
    portraitAlt={SITE_PROFILE.portraitAlt}
    lead={ABOUT_BIO.lead}
    philosophy={ABOUT_BIO.philosophy}
    facts={ABOUT_FACTS}
    highlights={ABOUT_HIGHLIGHTS}
  />

  <AboutExperienceSection
    items={DETAILED_EXPERIENCE}
    resumeUrl={SITE_PROFILE.resumeUrl}
  />

  <ContactSection email={SITE_PROFILE.email} {contactForm} />
</div>
