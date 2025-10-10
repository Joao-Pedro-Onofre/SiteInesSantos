// ESM reimplementation of the template bits we actually use
import AOS from 'aos'
import Typed from 'typed.js'

function toggleScrolled() {
	const body = document.body
	const header = document.querySelector('#header')
	if (!header) return
	// same condition as the template: header must be sticky/fixed
	if (
		!header.classList.contains('scroll-up-sticky') &&
		!header.classList.contains('sticky-top') &&
		!header.classList.contains('fixed-top')
	) return

	if (window.scrollY > 100) body.classList.add('scrolled')
	else body.classList.remove('scrolled')
}

function initMobileNav() {
	const btn = document.querySelector('.mobile-nav-toggle')
	if (!btn) return
	const toggle = () => {
		document.body.classList.toggle('mobile-nav-active')
		btn.classList.toggle('bi-list')
		btn.classList.toggle('bi-x')
	}
	btn.addEventListener('click', toggle)
	document.querySelectorAll('#navmenu a').forEach(a => {
		a.addEventListener('click', () => {
			if (document.body.classList.contains('mobile-nav-active')) toggle()
		})
	})
}

function initScrollTop() {
	const btn = document.querySelector('.scroll-top')
	if (!btn) return
	const update = () =>
		window.scrollY > 100 ? btn.classList.add('active') : btn.classList.remove('active')
	btn.addEventListener('click', e => {
		e.preventDefault()
		window.scrollTo({ top: 0, behavior: 'smooth' })
	})
	window.addEventListener('scroll', update, { passive: true })
	update()
}

export function initTemplate() {
	// header bg on scroll
	window.addEventListener('scroll', toggleScrolled, { passive: true })
	toggleScrolled()

	// AOS + Typed like the template
	AOS.init({ duration: 600, easing: 'ease-in-out', once: true, mirror: false })
	const typedEl = document.querySelector('.typed')
	if (typedEl) {
		const items = (typedEl.getAttribute('data-typed-items') || '').split(',').map(s => s.trim())
		// eslint-disable-next-line no-new
		new Typed('.typed', { strings: items, loop: true, typeSpeed: 100, backSpeed: 50, backDelay: 2000 })
	}

	initMobileNav()
	initScrollTop()
}
