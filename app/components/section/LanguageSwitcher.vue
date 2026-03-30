<script setup lang="ts">
import { Globe } from 'lucide-vue-next'
import { useI18n } from 'vue-i18n'

const { locale, setLocale } = useI18n()

const toggleLocale = () => {
	const nextLocale = locale.value === 'ru' ? 'en' : 'ru'
	setLocale(nextLocale)
}
</script>

<template>
	<div class="fixed top-6 right-6 z-100">
		<button
			@click="toggleLocale"
			class="group relative flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl hover:border-[#00d2ff]/50 transition-all duration-500 hover:glow-border overflow-hidden"
		>
			<!-- Background Glow -->
			<div
				class="absolute inset-0 bg-linear-to-r from-[#00d2ff]/0 via-[#00d2ff]/5 to-[#00d2ff]/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
			></div>

			<Globe
				:size="16"
				class="text-[#00d2ff]"
			/>

			<div
				class="flex items-center gap-1.5 text-[10px] font-black tracking-[0.2em] uppercase"
			>
				<span :class="locale === 'ru' ? 'text-[#00d2ff]' : 'text-white/30'">
					RU
				</span>
				<span class="text-white/10">/</span>
				<span :class="locale === 'en' ? 'text-[#00d2ff]' : 'text-white/30'">
					EN
				</span>
			</div>
		</button>
	</div>
</template>
