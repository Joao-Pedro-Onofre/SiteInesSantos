<template>
	<section id="hero" class="hero section dark-background">
		<div class="filter">
			<img :src="heroImg" alt="" data-aos="fade-in" />
		</div>

		<div class="container" data-aos="fade-up" data-aos-delay="100">
			<h2>Inês Santos</h2>
			<p>Sou <span ref="typedEl" class="typed"></span></p>

			<div class="social-links">
				<a href="#"><i class="bi bi-twitter-x"></i></a>
				<a href="#"><i class="bi bi-facebook"></i></a>
				<a href="#"><i class="bi bi-instagram"></i></a>
				<a href="#"><i class="bi bi-linkedin"></i></a>
			</div>

			<div class="button-section mt-3">
				<a class="btn btn-primary" href="#about">Contactem-me!</a>
				<a class="btn btn-primary" href="#about">O meu CV</a>
			</div>
		</div>
	</section>
</template>

<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import Typed from 'typed.js'
import heroImg from '@/assets/img/profile/hero.jpg'

const typedEl = ref(null)
let typed = null

onMounted(() => {
	typed = new Typed(typedEl.value, {
		strings: ['Organizada', 'Proativa', 'Pontual', 'Responsável', 'Leal'],
		typeSpeed: 50,
		backSpeed: 30,
		backDelay: 1200,
		loop: true
	})
})

onBeforeUnmount(() => {
	if (typed) typed.destroy()
})
</script>
