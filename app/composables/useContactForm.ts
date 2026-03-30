import { ref } from 'vue'

interface ContactFormData {
	name: string
	email: string
	message: string
}

export const useContactForm = () => {
	const isLoading = ref(false)
	const isSuccess = ref(false)
	const error = ref<string | null>(null)

	const { t } = useI18n()

	const submit = async (data: ContactFormData) => {
		isLoading.value = true
		error.value = null
		isSuccess.value = false

		try {
			const res = await fetch('https://formspree.io/f/sergdevguy@gmail.com', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
					Accept: 'application/json'
				},
				body: JSON.stringify(data)
			})

			if (!res.ok) {
				throw new Error(t('contact.form.error_cant_send'))
			}

			isSuccess.value = true
		} catch (err) {
			error.value =
				err instanceof Error ? err.message : t('contact.form.error_unknown')
		} finally {
			isLoading.value = false
		}
	}

	return {
		isLoading,
		isSuccess,
		error,
		submit
	}
}
