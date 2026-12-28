// All page content lives here. Edit this file to fill the layout with your own details.

export const site = {
	name: "Alexander Sanford",
	// Shown under the name in the hero.
	realName: "xor ➜ Patcharapol Pantawee (Thai)",
	role: "Student · Junior Developer",
	focus: "Web · Data · AI",
	email: "alexander.sanford.contact@pm.me",
	// Web3Forms key: sends the contact popup to your inbox. It is made to be public, so it can stay here.
	// The inbox it goes to is set at web3forms.com, not by `email` above.
	contactKey: "14568f32-5b51-4e21-837c-0dfece5bab64",
	// Résumé PDFs, one per language, made from src/data/resume.ts when the site builds.
	// The path sets the file's URL and the name it saves under.
	resume: {
		en: "/Alexander-Sanford-Resume.pdf",
		th: "/Alexander-Sanford-Resume-TH.pdf",
	},
	// CV PDFs, same idea as the résumé but with every project and the full skill list.
	cv: {
		en: "/Alexander-Sanford-CV.pdf",
		th: "/Alexander-Sanford-CV-TH.pdf",
	},
	// IANA time zone for the "Local time" clock in the hero. Use undefined to show the visitor's time.
	timeZone: "Asia/Bangkok" as string | undefined,
	intro:
		"I'm a second year student in University and junior developer. I build full-stack web apps, and I explore data science, machine learning, and deep learning. Right now I'm focus on studying but still looking for internships",
};

export const nav = [
	{ label: "Projects", href: "#work" },
	{ label: "Skills", href: "#skills" },
	{ label: "About", href: "#about" },
	{ label: "Contact", href: "#contact" },
];

export const socials = [
	{ label: "GitHub", href: "https://github.com/AlexanderDev-src" },
	{
		label: "LinkedIn",
		href: "https://www.linkedin.com/in/alexanderxorpatcharapol/",
	},
	{ label: "Kaggle", href: "https://kaggle.com/" },
	{ label: "Résumé (PDF) (Still on Update)", href: site.resume.en },
	{ label: "Résumé ภาษาไทย (PDF)", href: site.resume.th },
	{ label: "CV (PDF)", href: site.cv.en },
	{ label: "CV ภาษาไทย (PDF)", href: site.cv.th },
];

export const about = {
	// Path to your photo in /public (e.g. '/portrait.jpg'). Leave empty to show a placeholder.
	portrait: "/Myself/me.webp",
	quote: {
		before: "I'm curious about how things work; so I ",
		highlight: "build them",
		after: " to find out.",
	},
	bio: "I'm studying Computer Science and building side projects in my free time. I started with web development, then got curious about data and AI. I enjoy learning new tools, writing clean code, and working with a team. I'm still early in my career, and I want to learn from people who know more than me.",
};

export interface ProjectPhoto {
	src: string;
	caption: string;
}

export interface Project {
	name: string;
	year: string;
	kind: string;
	description: string;
	tags: string[];
	// Topics for the filter buttons above the projects, like "Full-stack" or "Machine Learning". Not shown on the card.
	topics?: string[];
	// Path to a 16:10 screenshot in /public. Leave empty to show a placeholder.
	image?: string;
	// Photos for the card collage and the gallery (paths in /public).
	// Leave empty (and no image) to show placeholder photos with the draftNote below.
	photos?: ProjectPhoto[];
	// Show the draft note. Defaults to true when there are no photos and no image.
	draft?: boolean;
	// Note for this project while it is a draft. Defaults to draftNote below.
	draftNote?: string;
	demo?: string;
	code?: string;
	// Other links for the card, like a report or a paper. Shown between the demo and code links.
	links?: { label: string; href: string }[];
}

// Shown on projects that still use placeholder photos.
export const draftNote =
	"Not finished yet. I'm still working on this project. The photos are placeholders only.";

// Stand-in photos from picsum.photos until a project has its own.
export const placeholderPhotos = (seed: string, count = 6): ProjectPhoto[] =>
	Array.from({ length: count }, (_, i) => ({
		src: `https://picsum.photos/seed/${seed}-${i}/900/1100`,
		caption: "Placeholder image",
	}));

const MONTHS = [
	"jan",
	"feb",
	"mar",
	"apr",
	"may",
	"jun",
	"jul",
	"aug",
	"sep",
	"oct",
	"nov",
	"dec",
];

// Turns a project date like "31 Oct 2026", "Sep 2026" or "2026" into a number for sorting.
// The day is optional: a month alone counts as its 1st, and a year alone as 1 January.
export const projectTime = (date: string) => {
	const match = date.match(/(?:(\d{1,2})\s+)?(?:([a-z]{3})[a-z]*\s+)?(\d{4})/i);
	if (!match) return 0;
	const month = match[2]
		? Math.max(MONTHS.indexOf(match[2].toLowerCase()), 0)
		: 0;
	return Date.UTC(Number(match[3]), month, Number(match[1] ?? 1));
};

// When a project was finished, for sorting. A range like "Aug 2026 - Oct 2026" counts by its end,
// and one that ends in "Present" comes before every date.
export const projectEnd = (date: string) => {
	const end = date.split(/\s+[-–—]\s+/).at(-1) ?? date;
	return /^present$/i.test(end) ? Number.MAX_SAFE_INTEGER : projectTime(end);
};

// Filter buttons above the projects. Each one matches a project's topics or tags (case does not matter).
// A button only shows when at least one project matches it, so topics with no projects yet can stay here.
export const projectFilters = {
	topics: [
		"Full-stack",
		"Back-end",
		"Front-end",
		"Machine Learning",
		"Deep Learning",
		"Data Science",
		"Neural Network",
	],
	languages: ["Rust", "Java", "C++", "C", "Python", "TypeScript", "JavaScript"],
};

// How many projects show at first. The rest open with the floating "Show more" button.
// The limit applies to whatever the filter shows, so a filter with more matches gets the button too.
export const projectsShown = 4;

// Everything a project can be filtered by, in lower case.
export const projectFilterKeys = (project: Project) =>
	[...(project.topics ?? []), ...project.tags].map((key) => key.toLowerCase());

// Shown by when they were finished, newest first, with the ones still going ("Present") at the front.
// The order here only decides between projects that finished in the same month.
export const projects: Project[] = [
	{
		name: "Empyrean",
		year: "24 Dec 2026 - Present",
		kind: "Hyprland dotfiles",
		description:
			"My Hyprland dotfiles, made to fit the way I want to use Hyprland. It's not a serious project, just something for my own desktop, and I'm still working on it. So far it has a bar, a Dock, a launcher, a control center, a calendar, settings and a lock screen, with colors that follow the wallpaper.",
		tags: ["Hyprland", "Quickshell", "QML", "Lua", "Shell"],
		photos: [
			{ src: "/projects/empyrean/desktop.webp", caption: "Desktop" },
			{ src: "/projects/empyrean/launcher.webp", caption: "Launcher" },
			{ src: "/projects/empyrean/settings.webp", caption: "Settings" },
			{ src: "/projects/empyrean/lock.webp", caption: "Lock screen" },
		],
		code: "https://github.com/AlexanderDev-src/empyrean",
	},
	{
		name: "Plagiarism Checker",
		year: "10 Nov 2026 - 11 Nov 2026",
		kind: "Full-stack web app",
		topics: ["Full-stack"],
		description:
			"Upload a document and get back a similarity percentage plus the matching passages, each linked to its source. It picks random phrases, searches Google for them, scrapes the top results and compares the text.",
		tags: ["Python", "Flask", "Svelte", "Astro"],
		photos: [
			{ src: "/projects/plagiarism-checker/1.png", caption: "Upload" },
			{ src: "/projects/plagiarism-checker/2.png", caption: "Checking" },
			{
				src: "/projects/plagiarism-checker/3.png",
				caption: "Similarity score",
			},
			{
				src: "/projects/plagiarism-checker/4.png",
				caption: "Matching sources",
			},
			{ src: "/projects/plagiarism-checker/5.png", caption: "Search details" },
			{ src: "/projects/plagiarism-checker/6.png", caption: "Dark mode" },
		],
		demo: "https://plagiarism-checker-rose.vercel.app",
		links: [
			{
				label: "Brief (DevProjects)",
				href: "https://www.codementor.io/projects/web/plagiarism-checker-website-atx32nf0oa",
			},
		],
		code: "https://github.com/AlexanderDev-src/plagiarism-checker",
	},
	{
		name: "Meridian",
		year: "22 Nov 2026 - 24 Nov 2026",
		kind: "Desktop app",
		topics: ["Full-stack"],
		description:
			"A desktop focus timer where each session is a flight. Pick a departure and a duration, board a real route that takes about that long, and watch the plane cross the globe while you work. It keeps a logbook of your flights, with stats, streaks and tags, plus sounds and alerts for landing.",
		tags: ["Tauri", "Rust", "TypeScript", "Tailwind CSS", "SQLite"],
		photos: [
			{ src: "/projects/meridian/1.png", caption: "Pick a flight" },
			{ src: "/projects/meridian/2.png", caption: "Boarding pass" },
			{ src: "/projects/meridian/3.png", caption: "Flight data" },
			{ src: "/projects/meridian/4.png", caption: "Sound & alerts" },
		],
		code: "https://github.com/AlexanderDev-src/meridian",
	},
	{
		name: "LexiLog",
		year: "Sep 2026",
		kind: "Full-stack web app",
		topics: ["Full-stack"],
		draft: true,
		draftNote:
			"In my config it's using tailscale to connect website only because for my security when I'm on public network <3",
		description:
			"A personal IELTS practice app that keeps vocabulary and writing in one place: Anki-style spaced repetition (FSRS) plus a timed writing editor with drafts, feedback, and mistake tracking.",
		tags: ["Rust", "Svelte", "TypeScript", "SQLite", "Docker"],
		photos: [
			{ src: "/projects/lexilog/1.png", caption: "Today" },
			{ src: "/projects/lexilog/2.png", caption: "Vocabulary deck" },
			{ src: "/projects/lexilog/3.png", caption: "Writing" },
			{ src: "/projects/lexilog/4.png", caption: "Practice log" },
		],
		code: "https://github.com/AlexanderDev-src/lexilog",
	},
	{
		name: "I BUILD CPU",
		year: "May 2026",
		kind: "Team project · Year 1",
		topics: ["Back-end"],
		draft: true,
		draftNote:
			"Limit test: Spring Boot + Clean Architecture with a team of first-years who had just learned Java. Why did I do this to myself? lmao",
		description:
			"An online store for computer parts, built by our first-year team with Spring Boot and Clean Architecture: JWT sign-in, products and categories, orders, credit top-ups, reviews, image uploads to MinIO, and an admin dashboard. I coordinated the team and implemented the use cases, but most of my time went into teaching my teammates, since the project was a big step up for first-years.",
		tags: [
			"Java",
			"Spring Boot",
			"Clean Architecture",
			"PostgreSQL",
			"MinIO",
			"Docker",
		],
		photos: [
			{ src: "/projects/i-build-cpu/1.webp", caption: "Store" },
			{ src: "/projects/i-build-cpu/2.webp", caption: "Product" },
			{ src: "/projects/i-build-cpu/3.webp", caption: "Reviews" },
			{ src: "/projects/i-build-cpu/4.webp", caption: "My orders" },
			{ src: "/projects/i-build-cpu/5.webp", caption: "Transactions" },
			{ src: "/projects/i-build-cpu/6.webp", caption: "Top-up" },
			{ src: "/projects/i-build-cpu/7.webp", caption: "Admin dashboard" },
			{ src: "/projects/i-build-cpu/8.webp", caption: "API docs (Swagger)" },
		],
		code: "https://github.com/Ax-47/java_project",
	},
	{
		name: "Nabla",
		year: "Sep 2026 - 31 Oct 2026",
		kind: "Neural Network",
		topics: ["Neural Network", "Deep Learning"],
		description:
			"∇ : A tiny reverse-mode autodiff engine and neural network library in C++23. Header-only, zero dependencies, 98% on MNIST.",
		tags: ["C++", "Neural Network", "Deep Learning"],
		photos: [
			{ src: "/projects/nabla/1.png", caption: "MNIST predictions" },
			{ src: "/projects/nabla/2.png", caption: "computation graph" },
			{ src: "/projects/nabla/3.png", caption: "nabla vs PyTorch" },
		],
		code: "https://github.com/AlexanderDev-src/nabla",
	},
	{
		name: "Task API",
		year: "Aug 2026",
		kind: "REST API · Rust → TypeScript",
		topics: ["Back-end"],
		draft: true,
		draftNote:
			"Status: Working on a login system, but I don't have free time for it yet.",
		description:
			"A Task/Todo REST API I first built in Rust with ntex to learn the language, now rebuilt in TypeScript on Bun and Elysia with Clean Architecture, still on PostgreSQL: create, list, update, and delete tasks with validation, status filters, due dates with a date-range filter, paging, and one JSON error shape. It has a small React + TypeScript client and an 86-check acceptance script.",
		tags: [
			"TypeScript",
			"Bun",
			"Elysia",
			"Clean Architecture",
			"PostgreSQL",
			"React",
			"Docker",
		],
		photos: [
			{ src: "/projects/taskapi/taskapi1.png", caption: "Board" },
			{ src: "/projects/taskapi/taskapi2.png", caption: "List" },
		],
		code: "https://github.com/AlexanderDev-src/task-api",
	},
	{
		name: "Social Media & Mental Health",
		year: "Aug 2026 - Oct 2026",
		kind: "Data Science · Year 2",
		topics: ["Data Science"],
		description:
			"A study of how time on social media, and the kind of content, relate to university students' mental well-being. The public Kaggle datasets turned out to be synthetic, so I ran my own survey at Khon Kaen University (121 students, Thai DASS-21) and analysed it in Python. Hours online show no link to depression, anxiety, or stress. Money problems show the strongest link. The results are in a full report and a paper in the AUCC conference format.",
		tags: ["Python", "pandas", "SciPy", "Matplotlib", "LaTeX"],
		photos: [
			{
				src: "/projects/social-mental-health/what-if-social-media.gif",
				caption: "What if: social media hours vs. DASS-21",
			},
			{
				src: "/projects/social-mental-health/usage-vs-mental-health.png",
				caption: "Kaggle data (synthetic): hours vs. mental health score",
			},
			{
				src: "/projects/social-mental-health/q1-usage-dass.png",
				caption: "Social media hours vs. DASS-21",
			},
			{
				src: "/projects/social-mental-health/qr2-social-media-dass-dimension.png",
				caption: "Social media hours and news days vs. each DASS-21 dimension",
			},
			{
				src: "/projects/social-mental-health/q3-news-anxiety.png",
				caption: "News days per week vs. DASS-21",
			},
			{
				src: "/projects/social-mental-health/q4-content-type.png",
				caption: "Content type vs. DASS-21",
			},
			{
				src: "/projects/social-mental-health/q5-interaction-dass.png",
				caption: "Daily habits vs. DASS-21 (correlations)",
			},
			{
				src: "/projects/social-mental-health/3d-usage-sleep-dass.png",
				caption: "Social media, sleep, and DASS-21: female vs. male",
			},
			{
				src: "/projects/social-mental-health/q6-gpa-finance.png",
				caption: "GPA and money vs. DASS-21",
			},
			{
				src: "/projects/social-mental-health/qr7-finance-dass-dimension.png",
				caption: "Money situation vs. each DASS-21 dimension",
			},
		],
		code: "https://github.com/AlexanderDev-src/DataSci_Social_and_MentalHealth",
		demo: "https://alexanderdev-src.github.io/DataSci_Social_and_MentalHealth/",
		links: [
			{
				label: "Full report",
				href: "https://github.com/AlexanderDev-src/DataSci_Social_and_MentalHealth/blob/main/Report_Full-report-0209Update1.pdf",
			},
			{
				label: "AUCC paper",
				href: "https://github.com/AlexanderDev-src/DataSci_Social_and_MentalHealth/blob/main/Report_aucc.pdf",
			},
		],
	},
];

export const timeline = [
	{
		when: "2025 - Present",
		title: "B.Sc. Computer Science",
		place: "Khon Kaen University",
	},
];

// Tech icons come from Devicon (MIT) by default. Iconify covers what Devicon lacks.
const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/";
const ICONIFY = "https://api.iconify.design/";

// Black logos that need inverting to show on the dark background.
export const darkIcons = [
	"nextjs",
	"express",
	"github",
	"markdown",
	"latex",
	"astro",
	"rust",
];

// A plain id is a Devicon icon, "set:name" is an Iconify icon (https://icon-sets.iconify.design),
// and anything with a slash is a URL or a file in public/.
export const iconUrl = (icon: string) => {
	if (icon.includes("/")) return icon;
	if (icon.includes(":")) return `${ICONIFY}${icon.replace(":", "/")}.svg`;
	return `${DEVICON}${icon}/${icon}-original.svg`;
};

export interface Skill {
	id: string;
	name: string;
	// Set when the icon is not the Devicon one for `id`.
	icon?: string;
}

export const skills: { group: string; items: Skill[] }[] = [
	{
		group: "Languages & Frameworks",
		items: [
			{ id: "cplusplus", name: "C++" },
			{ id: "python", name: "Python" },
			{ id: "rust", name: "Rust" },
			{ id: "typescript", name: "TypeScript" },
			{ id: "elysia", name: "Elysia", icon: "thesvg-color:elysiajs" },
			{ id: "react", name: "React" },
			{ id: "c", name: "C" },
			{ id: "java", name: "Java" },
		],
	},
	{
		group: "Frontend & Markup",
		items: [
			{ id: "svelte", name: "Svelte" },
			{ id: "astro", name: "Astro" },
			{ id: "html5", name: "HTML" },
			{ id: "css3", name: "CSS" },
			{ id: "tailwindcss", name: "Tailwind CSS" },
			{ id: "vitejs", name: "Vite" },
			{ id: "nextjs", name: "Next.js" },
			{ id: "markdown", name: "Markdown" },
			{ id: "latex", name: "LaTeX" },
		],
	},
	{
		group: "Backend",
		items: [
			{ id: "spring", name: "Spring" },
			{ id: "fastapi", name: "FastAPI" },
			{ id: "rust", name: "ntex" },
			{ id: "elysia", name: "Elysia", icon: "thesvg-color:elysiajs" },
		],
	},
	{
		group: "Database",
		items: [
			{ id: "postgresql", name: "PostgreSQL" },
			{ id: "sqlite", name: "SQLite" },
			{ id: "mysql", name: "MySQL" },
			{ id: "mongodb", name: "MongoDB" },
		],
	},
	{
		group: "Data & AI",
		items: [
			{ id: "pandas", name: "Pandas" },
			{ id: "numpy", name: "NumPy" },
			{ id: "scikitlearn", name: "scikit-learn" },
			{ id: "jupyter", name: "Jupyter" },
		],
	},
	{
		group: "OS & Tools",
		items: [
			{ id: "archlinux", name: "Arch Linux" },
			{ id: "neovim", name: "Neovim" },
			{ id: "git", name: "Git" },
			{ id: "github", name: "GitHub" },
			{ id: "docker", name: "Docker" },
			{ id: "postman", name: "Postman" },
		],
	},
];

// Background animation settings.
export const cosmos = {
	starDensity: 60, // 10–150
	nebulaIntensity: 20, // 0–120
	showBlackHole: true,
	showOrbitIcons: true,
	// Icons that spiral into the black hole (same forms as iconUrl), with a short label shown if the icon fails to load.
	orbitIcons: [
		["java", "Java"],
		["cplusplus", "C++"],
		["c", "C"],
		["typescript", "TS"],
		["python", "Py"],
		["react", "Re"],
		["spring", "Sp"],
		["postgresql", "SQL"],
		["mongodb", "DB"],
		["docker", "Dk"],
		["git", "git"],
		["neovim", "Nv"],
		["rust", "Ru"],
		["thesvg-color:elysiajs", "Elysia"],
	],
};
