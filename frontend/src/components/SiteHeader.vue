<template>
	<header id="header" class="header d-flex align-items-center fixed-top">
		<div class="container-fluid container-xl position-relative d-flex align-items-center justify-content-between">
			<a href="#hero" class="logo d-flex align-items-center">
				<h1 class="sitename">Inês Santos</h1>
			</a>

			<nav id="navmenu" class="navmenu" :class="{ 'is-open': isOpen }" aria-label="Primary">
				<ul>
					<li><a href="#hero" class="active" @click="close()">Home</a></li>
					<li><a href="#about" @click="close()">Sobre Mim</a></li>
					<li><a href="#experience" @click="close()">Experiencia</a></li>
					<li><a href="#contact" @click="close()">Contactos</a></li>
				</ul>

				<!-- Toggle icon only visible on small screens -->
				<i
					class="mobile-nav-toggle d-xl-none bi"
					:class="isOpen ? 'bi-x' : 'bi-list'"
					role="button"
					aria-label="Abrir menu"
					:aria-expanded="isOpen ? 'true' : 'false'"
					aria-controls="navmenu"
					@click="toggle" />
			</nav>
		</div>
	</header>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'

const isOpen = ref(false)
const toggle = () => {
	isOpen.value = !isOpen.value
	document.body.classList.toggle('no-scroll', isOpen.value)
}
const close = () => {
	isOpen.value = false
	document.body.classList.remove('no-scroll')
}

const onEsc = (e: KeyboardEvent) => {
	if (e.key === 'Escape') close()
}

onMounted(() => window.addEventListener('keydown', onEsc))
onBeforeUnmount(() => window.removeEventListener('keydown', onEsc))
</script>
