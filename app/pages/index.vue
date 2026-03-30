<script setup lang="ts">
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { onMounted } from 'vue'
import Contact from '~/components/section/Contact.vue'
import Experience from '~/components/section/Experience.vue'
import Hero from '~/components/section/Hero.vue'
import Skills from '~/components/section/Skills.vue'

if (import.meta.client) {
	gsap.registerPlugin(ScrollTrigger)
}

const { t } = useI18n()

onMounted(() => {
	if (import.meta.client) {
		const sections = gsap.utils.toArray('section')
		sections.forEach((section: any) => {
			gsap.from(section, {
				opacity: 0,
				y: 50,
				duration: 1,
				scrollTrigger: {
					trigger: section,
					start: 'top 80%',
					end: 'bottom 20%',
					toggleActions: 'play none none reverse'
				}
			})
		})
	}
})
</script>

<template>
	<main class="max-w-7xl mx-auto px-6 py-12 space-y-32">
		<Hero />
		<Skills />
		<Experience />
		<Contact />

		<footer
			class="pt-24 pb-12 text-center text-sm text-white/30 font-light tracking-widest uppercase"
		>
			{{ t('footer.text') }}
		</footer>
	</main>
</template>
