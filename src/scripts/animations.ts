import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion = window.matchMedia(
	'(prefers-reduced-motion: reduce)'
).matches;

if (!prefersReducedMotion) {
	ScrollTrigger.config({ ignoreMobileResize: true });

	const reveal = (
		targets: string,
		trigger: string,
		vars: gsap.TweenVars = {},
		start = 'top 82%'
	) => {
		const els = gsap.utils.toArray<HTMLElement>(targets);
		if (!els.length) return;

		gsap.from(els, {
			y: 40,
			opacity: 0,
			duration: 0.9,
			ease: 'power3.out',
			stagger: 0.09,
			clearProps: 'opacity,transform',
			scrollTrigger: {
				trigger,
				start,
				once: true,
			},
			...vars,
		});
	};

	const revealClip = (
		target: string,
		trigger: string,
		from: string,
		vars: gsap.TweenVars = {}
	) => {
		const el = document.querySelector<HTMLElement>(target);
		if (!el) return;

		gsap.from(el, {
			clipPath: from,
			duration: 1.15,
			ease: 'power3.inOut',
			scrollTrigger: {
				trigger,
				start: 'top 84%',
				once: true,
			},
			...vars,
		});
	};

	const parallax = (image: string, trigger: string) => {
		const img = document.querySelector<HTMLElement>(image);
		if (!img) return;

		gsap.fromTo(
			img,
			{ scale: 1.12, yPercent: -4 },
			{
				scale: 1.12,
				yPercent: 4,
				ease: 'none',
				scrollTrigger: {
					trigger,
					start: 'top bottom',
					end: 'bottom top',
					scrub: true,
				},
			}
		);
	};

	/* Hero — intro en carga */
	const hero = document.querySelector<HTMLElement>('.hero');
	if (hero) {
		const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

		tl.from('.hero__title', { y: 60, opacity: 0, duration: 1 })
			.from(
				'.hero__subtitle',
				{ y: 28, opacity: 0, duration: 0.75 },
				'-=0.65'
			)
			.from(
				'.hero__media',
				{
					clipPath: 'inset(0% 0% 100% 0%)',
					duration: 1.15,
					ease: 'power3.inOut',
				},
				'-=0.45'
			)
			.from(
				'.hero__whatsapp',
				{ scale: 0, opacity: 0, duration: 0.5, ease: 'back.out(1.8)' },
				'-=0.55'
			);
	}

	parallax('.hero__image', '.hero__media');

	/* Sobre nosotros */
	reveal('.about__copy > *', '.about__copy', { stagger: 0.12 });
	revealClip('.about__media', '.about__media', 'inset(0% 0% 100% 0%)');
	parallax('.about__media img', '.about__media');

	/* Áreas de especialización */
	reveal('.specialties__head > *', '.specialties__head', { stagger: 0.1 });
	reveal('.area', '.specialties__list', { y: 30, stagger: 0.09 });

	/* Portafolio */
	reveal('.portfolio__intro > *', '.portfolio__intro', { stagger: 0.08 });
	gsap.from('.portfolio__viewport', {
		opacity: 0,
		y: 40,
		scale: 0.98,
		duration: 1,
		ease: 'power3.out',
		clearProps: 'opacity,transform',
		scrollTrigger: {
			trigger: '.portfolio__viewport',
			start: 'top 84%',
			once: true,
		},
	});
	gsap.from('.progress__bar', {
		scaleX: 0,
		transformOrigin: 'left center',
		duration: 0.8,
		stagger: 0.06,
		ease: 'power3.out',
		clearProps: 'transform',
		scrollTrigger: {
			trigger: '.portfolio__progress',
			start: 'top 90%',
			once: true,
		},
	});

	/* Equipo */
	revealClip('.team__feature', '.team__feature', 'inset(0% 100% 0% 0%)');
	reveal('.stat', '.team__stats', { y: 36, stagger: 0.12 });

	/* Preguntas frecuentes */
	reveal('.faq__head > *', '.faq__head', { stagger: 0.09 });
	reveal('.faq__item', '.faq__list', { y: 28, stagger: 0.07 });

	/* Clientes */
	gsap.from('.clients__logo', {
		opacity: 0,
		y: 20,
		duration: 0.6,
		stagger: 0.04,
		ease: 'power2.out',
		clearProps: 'opacity,transform',
		scrollTrigger: {
			trigger: '.clients',
			start: 'top 88%',
			once: true,
		},
	});

	/* Footer */
	reveal('.footer__label, .footer__email, .footer__tagline', '.footer__contact', {
		y: 34,
		stagger: 0.12,
	});
	reveal(
		'.footer__bottom-inner > *',
		'.footer__bottom',
		{ y: 24, stagger: 0.1 },
		'top bottom'
	);

	const refresh = () => ScrollTrigger.refresh();
	window.addEventListener('load', refresh);
	if (document.fonts?.ready) {
		document.fonts.ready.then(refresh);
	}
}
