const professionalWork = [
	{
		id: 1,
		company: "TechClan",
		role: "Software Engineer",
		duration: "Jun 2025 – Present",
		location: "Lahore, Pakistan",
		logo: "/assets/tech-clan.png",
		projects: [
			{
				id: "tc-1",
				name: "Upcover",
				contributions: [
					"Revamped the UI of the Upcover Generic App from Figma designs, improving overall look and usability",
					"Implemented client-requested improvements and refinements based on feedback",
					"Handled testing and pull requests to ensure smooth, stable releases",
				],
				tags: ["React", "Figma", "UI/UX", "Testing", "PR Reviews"],
			},
			{
				id: "tc-2",
				name: "Upcover Admin App",
				contributions: [
					"Built the Upcover Motor Management project from scratch using React (via Loveable), handling core development end-to-end",
					"Integrated APIs and made ongoing UI improvements to enhance usability and performance",
					"Managed testing, pull requests, and deployments to ensure stable, production-ready releases",
				],
				tags: ["React", "Loveable", "REST APIs", "Deployments"],
			},
			{
				id: "tc-3",
				name: "Everbary",
				contributions: [
					"Built a full-stack real-time notification system using Firebase, powering in-app and push alerts across the platform",
					"Integrated Stripe payments and improved the invoicing flow, reducing billing errors and manual follow-ups",
					"Developed 1:1 and group chat between admins and clients with real-time message sync via Firebase",
					"Designed and built the Use Cases page from Figma to a fully responsive UI",
					"Led QA and testing across features, catching and resolving bugs before release",
					"Collaborated in a FERN stack environment for ~7 months, owning features end-to-end",
				],
				tags: ["Firebase", "Express", "React", "Node.js", "Stripe", "FERN Stack", "Real-time"],
			},
		],
	},
	{
		id: 2,
		company: "Viral Square",
		role: "Associate Software Engineer",
		duration: "Oct 2024 – Apr 2025",
		location: "Lahore, Pakistan",
		logo: "/assets/vs.png",
		projects: [
			{
				id: "vs-1",
				name: "FootballAroundMe",
				contributions: [
					"Fixed bugs and shipped client-requested features using React, Redux, and MongoDB",
					"Integrated CAPTCHA, third-party APIs, and a wishlist feature; built legal/compliance forms",
					"Maintained version control workflows via GitHub for a multi-developer team",
				],
				tags: ["React", "Redux", "MongoDB", "GitHub", "Third-party APIs"],
			},
			{
				id: "vs-2",
				name: "PinTv",
				contributions: [
					"Built and optimized REST APIs with Sequelize and PostgreSQL for live-streaming and scoreboard features",
					"Improved API response speed and reduced downtime during high-traffic live events",
					"Managed complex real-time data flows across streaming and performance-tracking modules",
				],
				tags: ["Node.js", "Sequelize", "PostgreSQL", "REST APIs", "Real-time"],
			},
		],
	},
];

export default professionalWork;
