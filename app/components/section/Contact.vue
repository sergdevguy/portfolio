<script setup lang="ts">
import gsap from 'gsap'
import { Github, Mail } from 'lucide-vue-next'
import { onMounted } from 'vue'

const { t } = useI18n()

onMounted(() => {
	gsap.from('.contact-form', {
		opacity: 0,
		y: 30,
		duration: 1,
		scrollTrigger: {
			trigger: '.contact-section',
			start: 'top 80%'
		}
	})
})
</script>

<template>
	<section
		id="contact"
		class="contact-section py-24"
	>
		<div class="mb-16 text-center">
			<h2
				class="text-4xl md:text-5xl font-black mb-4 uppercase tracking-tighter"
			>
				{{ t('contact.title') }}
				<span class="text-[#00d2ff]">{{ t('contact.title_accent') }}</span>
			</h2>
			<p class="text-white/40 font-light max-w-xl mx-auto">
				{{ t('contact.subtitle') }}
			</p>
		</div>

		<div class="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
			<!-- Contact info -->
			<div class="space-y-8">
				<div class="glass-card p-10 flex flex-col justify-center h-full">
					<h3 class="text-3xl font-bold mb-6">
						{{ t('contact.intro_title') }}
						<span class="text-[#00d2ff]">
							{{ t('contact.intro_title_accent') }}
						</span>
					</h3>
					<p class="text-white/50 mb-10 leading-relaxed font-light">
						{{ t('contact.intro_subtitle') }}
					</p>

					<div class="space-y-6">
						<a
							href="mailto:sergdevguy@gmail.com"
							class="flex items-center gap-4 group"
						>
							<div
								class="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-[#00d2ff]/20 transition-colors"
							>
								<Mail
									:size="20"
									class="text-white/40 group-hover:text-[#00d2ff] transition-colors"
								/>
							</div>
							<span
								class="text-lg font-medium text-white/60 group-hover:text-white transition-colors"
							>
								sergdevguy@gmail.com
							</span>
						</a>

						<div class="flex items-center gap-4 pt-6">
							<a
								href="#"
								class="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors group"
							>
								<Github
									:size="24"
									class="text-white/30 group-hover:text-white transition-colors"
								/>
							</a>
							<!-- <a
								href="#"
								class="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors group"
							>
								<Linkedin
									:size="24"
									class="text-white/30 group-hover:text-white transition-colors"
								/>
							</a> -->
						</div>
					</div>
				</div>
			</div>

			<ContactForm />
		</div>
	</section>
</template>
