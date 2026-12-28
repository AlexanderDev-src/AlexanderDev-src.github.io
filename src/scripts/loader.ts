// Takes the loader (Loader.astro) away once the page is ready. Times are in milliseconds since the
// page was opened. It stays for at least SHOW_FOR so the stars get to turn, and never past GIVE_UP.
const SHOW_FOR = 3500;
const GIVE_UP = 7000;
const FADE = 700;

const wait = (ms: number) => new Promise((done) => setTimeout(done, Math.max(0, ms)));

// Resolves when the loader starts to fade, or at once when it is not showing.
export async function loaderGone() {
	const root = document.documentElement;
	const loader = document.getElementById('loader');
	if (!loader || !root.hasAttribute('data-loading')) return;

	const pageLoad = new Promise((done) => {
		if (document.readyState === 'complete') done(null);
		else window.addEventListener('load', done, { once: true });
	});
	const ready = Promise.all([pageLoad, document.fonts.ready, wait(SHOW_FOR - performance.now())]);
	await Promise.race([ready, wait(GIVE_UP - performance.now())]);

	loader.style.display = 'grid';
	loader.style.pointerEvents = 'none';
	root.removeAttribute('data-loading');
	loader
		.animate({ opacity: [1, 0] }, { duration: FADE, easing: 'ease-out', fill: 'forwards' })
		.finished.then(() => loader.remove());
}
