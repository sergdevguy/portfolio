<script setup lang="ts">
import gsap from 'gsap'
import { Briefcase, Calendar, MapPin } from 'lucide-vue-next'
import { onMounted } from 'vue'
import { experiences } from '~/constants/experience'

const { t } = useI18n()

onMounted(() => {
	gsap.from('.experience-item', {
		opacity: 0,
		x: -30,
		stagger: 0.2,
		duration: 1,
		scrollTrigger: {
			trigger: '.experience-list',
			start: 'top 80%'
		}
	})
})
</script>

<template>
	<section
		id="experience"
		class="py-24"
	>
		<div class="mb-16 text-center">
			<h2
				class="text-4xl md:text-5xl font-black mb-4 uppercase tracking-tighter"
			>
				{{ t('experience.title') }}
				<span class="text-[#9d50bb]">{{ t('experience.title_accent') }}</span>
			</h2>
			<p class="text-white/40 font-light max-w-xl mx-auto">
				{{ t('experience.subtitle') }}
			</p>
		</div>

		<div class="experience-list space-y-12 max-w-4xl mx-auto">
			<div
				v-for="(exp, index) in experiences"
				:key="index"
				class="experience-item relative pl-12 border-l border-white/10 group"
			>
				<!-- Timeline Dot -->
				<div
					class="absolute -left-1.25 top-0 w-2.5 h-2.5 rounded-full bg-white/20 group-hover:bg-[#9d50bb] group-hover:glow-border transition-all duration-500"
				></div>

				<div
					class="glass-card p-8 group-hover:border-[#9d50bb]/50 transition-all duration-500"
				>
					<div class="flex flex-wrap items-start justify-between gap-4 mb-6">
						<div>
							<h3
								class="text-2xl font-bold mb-1 group-hover:text-[#9d50bb] transition-colors"
							>
								{{ exp.role }}
							</h3>
							<div class="flex items-center gap-4 text-sm text-white/40">
								<span
									class="flex items-center gap-1.5 font-medium text-white/60"
								>
									<Briefcase :size="14" />
									{{ exp.company }}
								</span>
								<span class="flex items-center gap-1.5">
									<Calendar :size="14" />
									{{ exp.period }}
								</span>
								<span class="flex items-center gap-1.5">
									<MapPin :size="14" />
									{{ exp.location }}
								</span>
							</div>
						</div>
					</div>

					<p class="text-white/60 mb-6 leading-relaxed font-light">
						{{ exp.description }}
					</p>

					<ul class="space-y-3">
						<li
							v-for="(achievement, aIndex) in exp.achievements"
							:key="aIndex"
							class="flex items-start gap-3 text-sm text-white/50 group-hover:text-white/80 transition-colors"
						>
							<div
								class="mt-1.5 w-1.5 min-w-1.5 h-1.5 rounded-full bg-[#9d50bb]/50"
							></div>
							{{ achievement }}
						</li>
					</ul>
				</div>
			</div>
		</div>
	</section>
</template>
