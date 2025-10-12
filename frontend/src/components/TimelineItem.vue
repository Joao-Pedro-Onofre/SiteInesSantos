<template>
	<li
		class="animate-box" :class="[inverted ? 'timeline-inverted' : 'timeline-unverted']" data-aos="fade-up" :data-aos-delay="delay">
		<div class="timeline-badge"><i :class="icon"></i></div>
		<div class="timeline-panel">
			<div class="timeline-heading">
				<h3 class="timeline-title">{{ title }}</h3>
				<span class="company">{{ company }}</span>
			</div>
			<div class="timeline-body whitespace-pre-line">
				<p>{{ body }}</p>
			</div>
		</div>
	</li>
</template>

<script setup>
const props = defineProps({
	icon: { type: String, required: true },
	title: { type: String, required: true },
	company: { type: String, required: true },
	body: { type: String, required: true },
	inverted: { type: Boolean, default: false },
	delay: { type: [Number, String], default: 0 }
})
</script>
