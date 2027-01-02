<script lang="ts">
  import ReadingProgress from '#lib/components/layout/reading-progress.svelte';
  import { RECENT_EXPERIENCE } from '#lib/data/about';
  import { FEATURED_PROJECTS } from '#lib/data/projects';
  import { SITE_PROFILE, SOCIAL_LINKS } from '#lib/data/site';
  import { SKILL_CATEGORIES } from '#lib/data/skills';
  import { HERO_NOTE } from '#lib/data/work';

  import { ExperienceSection } from './experience';
  import { HeroSection } from './hero';
  import { ProjectsSection } from './projects';
  import { SkillsSection } from './skills';
</script>

<ReadingProgress />

<div class="animate-page-enter flex flex-1 flex-col">
  <HeroSection
    location={SITE_PROFILE.location}
    headlineHighlight={SITE_PROFILE.headlineHighlight}
    headlineRest={SITE_PROFILE.headlineRest}
    name={SITE_PROFILE.name}
    bio={SITE_PROFILE.bio}
    portrait={SITE_PROFILE.portrait}
    hoverPortraits={SITE_PROFILE.hoverPortraits}
    portraitAlt={SITE_PROFILE.portraitAlt}
    socials={SOCIAL_LINKS}
    note={HERO_NOTE}
  />

  <ProjectsSection projects={FEATURED_PROJECTS} />

  <SkillsSection categories={SKILL_CATEGORIES} />

  <ExperienceSection items={RECENT_EXPERIENCE} />
</div>
