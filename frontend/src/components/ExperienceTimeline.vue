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
	{ icon: 'bi bi-briefcase-fill', title: 'Senior Developer', company: 'Company Name - 2016 - Current', body: 'Far far away, behind the word mountains...' },
	{ icon: 'bi bi-briefcase-fill', title: 'Junior Developer', company: 'Company Name - 2013 - 2015', body: 'Far far away, behind the word mountains...' },
	{ icon: 'bi bi-briefcase-fill', title: 'UI/UX Designer', company: 'Company Name - 2010 - 2012', body: 'Far far away, behind the word mountains...' }
]

const education = [
	{ icon: 'bi bi-mortarboard-fill', title: 'Masters Degree', company: 'University Name - 2007 - 2009', body: 'Far far away, behind the word mountains...' },
	{ icon: 'bi bi-mortarboard-fill', title: 'Bachelors Degree', company: 'University Name - 2002 - 2006', body: 'Far far away, behind the word mountains...' },
	{ icon: 'bi bi-mortarboard-fill', title: 'Diploma Course', company: 'College Name - 1999 - 2001', body: 'Far far away, behind the word mountains...' },
	{ icon: 'bi bi-mortarboard-fill', title: 'Graduation', company: 'College Name - 1994 - 1998', body: 'Far far away, behind the word mountains...' }
]
</script>
