<script setup lang="ts">
import gsap from 'gsap'
import { onMounted, ref } from 'vue'

const stars = ref<HTMLDivElement | null>(null)

onMounted(() => {
	if (stars.value) {
		const starCount = 100
		for (let i = 0; i < starCount; i++) {
			const star = document.createElement('div')
			star.className = 'absolute bg-white rounded-full'
			const size = Math.random() * 2 + 1
			star.style.width = `${size}px`
			star.style.height = `${size}px`
			star.style.left = `${Math.random() * 100}%`
			star.style.top = `${Math.random() * 100}%`
			star.style.opacity = `${Math.random() * 0.5 + 0.2}`
			stars.value.appendChild(star)

			gsap.to(star, {
				opacity: Math.random() * 0.8 + 0.2,
				duration: Math.random() * 2 + 1,
				repeat: -1,
				yoyo: true,
				ease: 'power1.inOut',
				delay: Math.random() * 2
			})
		}
	}
})
</script>

<template>
	<div class="relative min-h-screen bg-[#050505] overflow-hidden">
		<!-- Stars bg -->
		<div
			ref="stars"
			class="fixed inset-0 pointer-events-none z-0"
		></div>

		<!-- Glows bg -->
		<div
			class="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#00d2ff]/10 blur-[150px] rounded-full pointer-events-none z-0"
		></div>
		<div
			class="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#9d50bb]/10 blur-[150px] rounded-full pointer-events-none z-0"
		></div>

		<LanguageSwitcher />

		<!-- Main content -->
		<div class="relative z-10">
			<NuxtLayout>
				<NuxtPage />
			</NuxtLayout>
		</div>
	</div>
</template>
