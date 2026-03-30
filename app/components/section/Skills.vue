<script setup lang="ts">
import gsap from 'gsap'
import {
	Cloud,
	Code2,
	Cpu,
	Database,
	Figma,
	GitBranch,
	Globe,
	Layers,
	Layout,
	ShieldCheck,
	Zap
} from 'lucide-vue-next'
import { onMounted } from 'vue'

const { t } = useI18n()

const coreSkills = [
	{ name: 'TypeScript', icon: Layout },
	{ name: 'Vue 3', icon: Code2 },
	{ name: 'Nuxt 4', icon: Zap },
	{ name: 'Composition API', icon: Cpu },
	{ name: 'Vue Router', icon: Database },
	{ name: 'Pinia', icon: Database },
	{ name: 'Vite', icon: Zap },
	{ name: 'Vitest', icon: ShieldCheck },
	{ name: 'Tailwind', icon: Globe }
]

const additionalSkills = [
	{ name: 'GSAP', icon: Layers },
	{ name: 'GraphQL', icon: Database },
	{ name: 'WebSockets', icon: Zap },
	{ name: 'Docker', icon: Cloud },
	{ name: 'CI/CD', icon: GitBranch },
	{ name: 'Figma', icon: Figma }
]

onMounted(() => {
	const tl = gsap.timeline({
		scrollTrigger: {
			trigger: '.skills-section',
			start: 'top 80%'
		}
	})

	tl.from('.skills-header', { opacity: 0, y: 20, duration: 0.8 })
		.from(
			'.skill-badge-core',
			{
				opacity: 0,
				scale: 0.8,
				y: 20,
				stagger: 0.05,
				duration: 0.5,
				ease: 'back.out(1.7)'
			},
			'-=0.4'
		)
		.from(
			'.skill-badge-additional',
			{
				opacity: 0,
				scale: 0.8,
				y: 10,
				stagger: 0.03,
				duration: 0.4,
				ease: 'power2.out'
			},
			'-=0.2'
		)
})
</script>

<template>
	<section
		id="skills"
		class="skills-section py-24"
	>
		<div class="skills-header mb-16 text-center">
			<h2
				class="text-4xl md:text-5xl font-black mb-4 uppercase tracking-tighter"
			>
				{{ t('skills.title') }}
				<span class="text-[#00d2ff]">{{ t('skills.title_accent') }}</span>
			</h2>
			<p class="text-white/40 font-light max-w-xl mx-auto">
				{{ t('skills.subtitle') }}
			</p>
		</div>

		<div class="max-w-5xl mx-auto space-y-16">
			<!-- Core skills -->
			<div class="space-y-6">
				<div class="flex items-center gap-4">
					<h3
						class="text-sm font-bold uppercase tracking-[0.3em] text-white/30 whitespace-nowrap"
					>
						{{ t('skills.core_title') }}
					</h3>
					<div
						class="h-px w-full bg-linear-to-r from-white/10 to-transparent"
					></div>
				</div>

				<div class="flex flex-wrap gap-4">
					<div
						v-for="skill in coreSkills"
						:key="skill.name"
						class="skill-badge-core glass-card px-4 py-2 flex items-center gap-2 group hover:border-[#00d2ff]/50 cursor-default hover:glow-border"
					>
						<component
							:is="skill.icon"
							:size="18"
							class="text-white/40 group-hover:text-[#00d2ff] transition-colors"
						/>
						<span
							class="text-sm font-medium text-white/70 group-hover:text-white transition-colors"
						>
							{{ skill.name }}
						</span>
					</div>
				</div>
			</div>

			<!-- Additional skills -->
			<div class="space-y-6">
				<div class="flex items-center gap-4">
					<h3
						class="text-sm font-bold uppercase tracking-[0.3em] text-white/30 whitespace-nowrap"
					>
						{{ t('skills.additional_title') }}
					</h3>
					<div
						class="h-px w-full bg-linear-to-r from-white/10 to-transparent"
					></div>
				</div>

				<div class="flex flex-wrap gap-3">
					<div
						v-for="skill in additionalSkills"
						:key="skill.name"
						class="skill-badge-additional px-4 py-2 rounded-lg border border-white/5 bg-white/2 flex items-center gap-2 group hover:bg-white/5 hover:border-white/10 cursor-default"
					>
						<component
							:is="skill.icon"
							:size="14"
							class="text-white/20 group-hover:text-white/60 transition-colors"
						/>
						<span
							class="text-xs font-medium text-white/40 group-hover:text-white/80 transition-colors"
						>
							{{ skill.name }}
						</span>
					</div>
				</div>
			</div>
		</div>
	</section>
</template>

<style>
@reference "tailwindcss";

.skill-badge-core {
	@apply relative overflow-hidden;
}

.skill-badge-core::after {
	content: '';
	@apply absolute inset-0 bg-linear-to-r from-transparent via-white/5 to-transparent -translate-x-full transition-transform duration-1000;
}

.skill-badge-core:hover::after {
	@apply translate-x-full;
}
</style>
