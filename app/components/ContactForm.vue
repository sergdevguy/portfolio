<script setup lang="ts">
const { submit, isLoading, isSuccess, error } = useContactForm()

const { t } = useI18n()

const form = reactive({
	name: '',
	email: '',
	message: ''
})

const handleSubmit = async () => {
	await submit(form)
}

watch(isSuccess, () => {
	form.name = ''
	form.email = ''
	form.message = ''
})
</script>

<template>
	<div
		:class="{
			'border-red-500!': error,
			'border-green-500!': isSuccess
		}"
		class="contact-form glass-card p-10"
	>
		<form
			@submit.prevent="handleSubmit"
			class="space-y-6"
		>
			<div class="space-y-2">
				<label
					class="text-xs font-bold uppercase tracking-widest text-white/30 ml-1"
				>
					{{ t('contact.form.name_title') }}
				</label>
				<input
					v-model="form.name"
					type="text"
					name="name"
					required
					:placeholder="t('contact.form.name_placeholder')"
					class="w-full px-6 py-4 rounded-xl bg-white/5 border border-white/10 focus:border-[#00d2ff]/50 focus:outline-none transition-all placeholder:text-white/10"
				/>
			</div>

			<div class="space-y-2">
				<label
					class="text-xs font-bold uppercase tracking-widest text-white/30 ml-1"
				>
					{{ t('contact.form.email_title') }}
				</label>
				<input
					v-model="form.email"
					type="email"
					required
					name="email"
					:placeholder="t('contact.form.email_placeholder')"
					class="w-full px-6 py-4 rounded-xl bg-white/5 border border-white/10 focus:border-[#00d2ff]/50 focus:outline-none transition-all placeholder:text-white/10"
				/>
			</div>

			<div class="space-y-2">
				<label
					class="text-xs font-bold uppercase tracking-widest text-white/30 ml-1"
				>
					{{ t('contact.form.message_title') }}
					{{ form.message.length }}/1000
				</label>
				<textarea
					v-model="form.message"
					required
					rows="6"
					maxlength="1000"
					minlength="10"
					name="message"
					:placeholder="t('contact.form.message_placeholder')"
					class="w-full px-6 py-4 rounded-xl bg-white/5 border border-white/10 focus:border-[#00d2ff]/50 focus:outline-none transition-all placeholder:text-white/10 resize-none"
				></textarea>
			</div>

			<button
				:disabled="isLoading"
				class="w-full py-5 rounded-xl bg-linear-to-r from-[#00d2ff] to-[#9d50bb] text-white font-bold hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group"
			>
				<Send :size="18" />
				{{ isLoading ? t('contact.form.sending') : t('contact.form.send') }}
			</button>

			<p
				class="text-center text-2xl text-green-500"
				v-if="isSuccess"
			>
				Message sent
			</p>
			<p
				class="text-center text-2xl text-red-500"
				v-if="error"
			>
				{{ error }}
			</p>
		</form>
	</div>
</template>
