<script lang="ts">
	import {
		FEATURED_PROJECTS,
		RECENT_EXPERIENCE,
		SITE_PROFILE,
		SKILL_CATEGORIES,
		SOCIAL_LINKS
	} from '#lib/data/home';
	import ReadingProgress from '#lib/components/layout/ReadingProgress.svelte';
	import HeroSection from './HeroSection.svelte';
	import ProjectsSection from './ProjectsSection.svelte';
	import SkillsSection from './SkillsSection.svelte';
	import ExperienceSection from './ExperienceSection.svelte';
</script>

<ReadingProgress />

<HeroSection
	location={SITE_PROFILE.location}
	specialty={SITE_PROFILE.specialty}
	headlineHighlight={SITE_PROFILE.headlineHighlight}
	headlineRest={SITE_PROFILE.headlineRest}
	name={SITE_PROFILE.name}
	tagline={SITE_PROFILE.tagline}
	bio={SITE_PROFILE.bio}
	portrait={SITE_PROFILE.portrait}
	portraitAlt={SITE_PROFILE.portraitAlt}
	email={SITE_PROFILE.email}
	socials={SOCIAL_LINKS}
/>

<ProjectsSection projects={FEATURED_PROJECTS} />

<SkillsSection categories={SKILL_CATEGORIES} />

<ExperienceSection items={RECENT_EXPERIENCE} />
