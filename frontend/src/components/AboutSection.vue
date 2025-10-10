<template>
	<section id="about" class="about section">
		<div class="container section-title" data-aos="fade-up">
			<h2>Sobre mim</h2>
		</div>

		<div class="container" data-aos="fade-up" data-aos-delay="100">
			<div class="row gy-4 align-items-center justify-content-center">
				<div class="col-12 col-md-auto md:w-80 md:h-80 rounded-full p-[3px] avatar-ring shadow-glow">
					<div class="avatar avatar-ring shadow-glow rounded-circle">
						<div class="avatar_images rounded-circle bg-white p-1 h-100">
							<img :src="profileImg" class="w-100 h-100 rounded-circle object-fit-cover" alt="">
						</div>
					</div>
				</div>

				<div class="col-md-1 d-none d-md-flex justify-content-center"></div>

				<div class="col-12 col-md-5 col-lg-6 content">
					<h3>Sou proativa, comunicativa e com grande sentido de responsabilidade. Gosto de trabalhar em equipa, em ambientes organizados.</h3>
					<p class="mt-2">Fora do trabalho, adoro a praia, o contacto com a natureza e, mas também, ficar em casa a ver um bom filme</p>
					<br>
					<h4 class="exp-title"><strong>Experiencia</strong></h4>
					<ul>
						<li><i class="bi bi-check2-all"></i> <span>Contabilidade</span></li>
						<li><i class="bi bi-check2-all"></i> <span>Gestão Administrativa</span></li>
						<li><i class="bi bi-check2-all"></i> <span>Atendimento ao Publico</span></li>
					</ul>
				</div>
			</div>
		</div>
	</section>
</template>

<script setup lang="ts">
import profileImg from '@/assets/img/profile/hero2.jpeg'
</script>
