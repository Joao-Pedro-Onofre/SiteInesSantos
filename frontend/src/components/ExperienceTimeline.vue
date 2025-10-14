<template>
	<section id="experience">
		<div id="fh5co-resume" class="fh5co-bg-color">
			<div class="container">
				<div class="row">
					<div class="section-title">
						<h2 class="sectio-title">Experiencia</h2>
					</div>
				</div>

				<div class="row">
					<div class="col-md-12 col-md-offset-0">
						<ul class="timeline">
							<li class="timeline-heading text-center">
								<div>
									<h3>Trabalho</h3>
								</div>
							</li>

							<TimelineItem
								v-for="(item, i) in work"
								:key="`work-${i}`"
								:icon="item.icon"
								:title="item.title"
								:company="item.company"
								:body="item.body"
								:inverted="i % 2 === 1"
								:delay="(i + 1) * 100" />

							<br />
							<li class="timeline-heading text-center">
								<div>
									<h3>Educação</h3>
								</div>
							</li>

							<TimelineItem
								v-for="(item, i) in education"
								:key="`edu-${i}`"
								:icon="item.icon"
								:title="item.title"
								:company="item.company"
								:body="item.body"
								:inverted="i % 2 === 0"
								:delay="(i + 1) * 100" />
						</ul>
					</div>
				</div>
			</div>
		</div>
	</section>
</template>

<script setup>
import TimelineItem from './TimelineItem.vue'

const work = [
	{ icon: 'bi bi-briefcase-fill', title: 'Assistente Administrativa', company: 'União de Pombal - Set. 2024 - Fev. 2025', body: '⮞ Emissão de notas de pagamento\n⮞ Lançamento de faturas\n⮞ Criação de folhas de jogo\n⮞ Requisição de equipamentos\n⮞ Apoio de gestão e planeamento aos diversos departamentos\n⮞ Organização do material\n⮞ Atendimento ao público\n⮞ Pedidos de pagamento das mensalidades\n⮞Honorários' },
	{ icon: 'bi bi-briefcase-fill', title: 'Empregada de Gelataria', company: 'Gelataria Bamidi2 - Fev. 2022 - Mar.2024', body: '⮞ Preparação e produção de gelados artesanais\n⮞ Organização da sala incluindo atendimento ao público\n⮞ Gestão logística da loja\n⮞ Criação de conteúdo digital \n⮞ Marketing do produto' },
	{ icon: 'bi bi-briefcase-fill', title: 'Auxiliar de Técnico de Próteses Dentárias', company: 'TEMPLIDENTE Clinica Dentária - Dez. 2018 - Jun. 2019', body: '⮞ Apoio no fabrico de próteses dentárias\n⮞ Emissão de notas fiscais e arquivo de documentos\n⮞ Apoio na receção de mercadorias\n⮞ Limpeza diária do espaço' },
	{ icon: 'bi bi-briefcase-fill', title: 'Auxiliar de TOC', company: 'IOB – Informação Objetiva de Contabilidade e Fiscalidade - Fev. 2018 - Jun. 2018', body: '⮞ Administração da documentação contabilística de empresas\n⮞ Separação e retificação de documentos\n⮞ Lançamento de notas fiscais\n⮞ Registo no E-Faturas de notas de despesa.' },
	{ icon: 'bi bi-briefcase-fill', title: 'Auxiliar de Técnica de Gestão de Condomínios', company: 'BEHOME – Gestão de Condomínios - Mai. 2015 - Ago. 2016', body: '⮞ Administração geral com a elaboração de convocatórias\n⮞ Emissão de quotas e cobrança de quotas em atraso\n⮞ Pagamento e envio de recibos de pagamento das quotas.' }
]

const education = [
<<<<<<< Updated upstream
	{ icon: 'bi bi-mortarboard-fill', title: 'Desenvolvimento Web e Multimédia (TeSP)', company: 'Instituto Politécnico de Leiria - 2019 - 2021', body: '⮞ Desenvolvimento web\n⮞ Design gráfico\n⮞ Design web\n⮞ Desenvolvimento de bases de dados e Backend\n⮞ Desenvolvimento de conteudos multimédia' },
	{ icon: 'bi bi-mortarboard-fill', title: 'Bachelors Degree', company: 'University Name - 2002 - 2006', body: 'Far far away, behind the word mountains...' },
	{ icon: 'bi bi-mortarboard-fill', title: 'Diploma Course', company: 'College Name - 1999 - 2001', body: 'Far far away, behind the word mountains...' },
	{ icon: 'bi bi-mortarboard-fill', title: 'Graduation', company: 'College Name - 1994 - 1998', body: 'Far far away, behind the word mountains...' }
=======
	{ icon: 'bi bi-mortarboard-fill', title: 'Curso Técnico Superior Profissional de Contabilidade e Gestão', company: 'Instituto Politécnico de Pombal - 2002 - 2006' },
	{ icon: 'bi bi-mortarboard-fill', title: 'Curso Profissional de Técnicas de Secretariado', company: 'Secundária de Pombal - Data' },
>>>>>>> Stashed changes
]
</script>
