<script setup lang="ts">
import gsap from 'gsap'
import { ChevronDown, Github, Mail, Rocket } from 'lucide-vue-next'
import { onMounted } from 'vue'

const { t } = useI18n()

onMounted(() => {
	const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

	tl.from('.hero-title span', { y: 100, stagger: 0.1, duration: 1 }, 0.5)
		.from('.hero-subtitle', { opacity: 0, y: 20, duration: 1 }, '-=0.5')
		.from('.hero-cta', { opacity: 0, y: 20, duration: 1 }, '-=0.8')
		.from(
			'.hero-scroll',
			{ opacity: 0, y: -10, repeat: -1, yoyo: true, duration: 1.5 },
			'-=0.8'
		)
		.from(
			'.hero-badge',
			{
				opacity: 0,
				scale: 1.1,
				filter: 'blur(15px)',
				duration: 0.5
			},
			'-=0.5'
		)
})

const scrollToContent = () => {
	window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })
}
</script>

<template>
	<section
		class="min-h-[90vh] flex flex-col items-center justify-center text-center relative pt-20"
	>
		<!-- Badge -->
		<div
			class="hero-badge mb-8 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-[#00d2ff] text-xs font-medium tracking-[0.2em] uppercase flex items-center gap-2"
		>
			<div class="w-1.5 h-1.5 rounded-full bg-[#00d2ff] animate-pulse"></div>
			{{ t('hero.badge') }}
		</div>

		<!-- Title -->
		<h1
			ref="title"
			class="hero-title text-6xl md:text-8xl font-black mb-6 leading-[0.9] tracking-tighter uppercase overflow-hidden"
		>
			<span class="block">{{ t('hero.title') }}</span>
			<span
				class="block text-transparent bg-clip-text bg-linear-to-r from-[#00d2ff] to-[#9d50bb]"
			>
				{{ t('hero.title_accent') }}
			</span>
		</h1>

		<!-- Subtitle -->
		<p
			ref="subtitle"
			class="hero-subtitle max-w-2xl text-lg md:text-xl text-white/60 font-light mb-12 leading-relaxed"
		>
			{{ t('hero.subtitle', { years: t('hero.years') }) }}
		</p>

		<!-- CTAs -->
		<div
			ref="cta"
			class="hero-cta flex flex-wrap items-center justify-center gap-6"
		>
			<button
				class="px-8 py-4 rounded-full bg-white text-black font-bold hover:scale-105 transition-transform flex items-center gap-2"
			>
				<Rocket :size="20" />
				{{ t('hero.cta_projects') }}
			</button>
			<div class="flex items-center gap-4">
				<a
					href="https://github.com/sergdevguy"
					target="_blank"
					class="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors"
				>
					<Github :size="20" />
				</a>
				<a
					href="https://t.me/sergdevguy"
					class="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors"
				>
					<Telegram :size="20" />
				</a>
				<a
					href="mailto:sergdevguy@gmail.com"
					class="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors"
				>
					<Mail :size="20" />
				</a>
			</div>
		</div>

		<!-- Scroll Indicator -->
		<button
			@click="scrollToContent"
			class="hero-scroll absolute bottom-10 left-1/2 -translate-x-1/2 text-white/20 hover:text-white/50 transition-colors"
		>
			<ChevronDown :size="32" />
		</button>
	</section>
</template>

<style scoped>
.hero-title span {
	display: block;
}
</style>
