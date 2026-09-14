import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { FaLaptopCode, FaMapMarkerAlt, FaChevronDown, FaCheckCircle } from "react-icons/fa";
import professionalWork from "./data/data.js";

// Single project sub-card
function ProjectCard({ project, index }) {
	return (
		<motion.div
			initial={{ opacity: 0, y: 12 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, amount: 0.2 }}
			transition={{ duration: 0.35, delay: index * 0.07 }}
			className="flex flex-col gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-4 transition-all duration-200 hover:border-teal-400/30 hover:bg-white/[0.04] hover:shadow-card-hover"
		>
			{/* Project name */}
			<h4 className="text-sm font-bold text-white">{project.name}</h4>

			{/* Contributions */}
			<ul className="flex flex-col gap-1.5">
				{project.contributions.map((point, i) => (
					<li key={i} className="flex items-start gap-2 text-xs leading-5 text-slate-400">
						<FaCheckCircle className="mt-0.5 shrink-0 text-teal-500/60 text-[10px]" aria-hidden="true" />
						{point}
					</li>
				))}
			</ul>

			{/* Tech tags */}
			<div className="flex flex-wrap gap-1.5 pt-1">
				{project.tags.map((tag) => (
					<span
						key={tag}
						className="rounded-md border border-teal-400/20 bg-teal-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-teal-400"
					>
						{tag}
					</span>
				))}
			</div>
		</motion.div>
	);
}

// Company card — always visible header, projects expand/collapse
function CompanyCard({ company, index }) {
	const [expanded, setExpanded] = useState(true);

	return (
		<motion.div
			initial={{ opacity: 0, y: 16 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, amount: 0.15 }}
			transition={{ duration: 0.45, delay: index * 0.1 }}
			className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]"
		>
			{/* Company header */}
			<button
				onClick={() => setExpanded((v) => !v)}
				aria-expanded={expanded}
				className="flex w-full items-center justify-between gap-4 p-5 text-left transition-colors hover:bg-white/[0.03] sm:p-6"
			>
				<div className="flex items-center gap-4">
					{/* Logo */}
					<span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05]">
						<Image
							src={company.logo}
							width={32}
							height={32}
							alt={company.company}
							className="rounded-md object-contain"
							style={{ width: 32, height: "auto" }}
						/>
					</span>

					{/* Company info */}
					<div className="flex flex-col gap-0.5">
						<div className="flex flex-wrap items-center gap-2">
							<h3 className="text-base font-bold text-white sm:text-lg">
								{company.company}
							</h3>
							<span className="rounded-full border border-slate-500/40 bg-slate-700/40 px-2.5 py-0.5 text-[11px] font-semibold text-slate-300">
								{company.role}
							</span>
						</div>
						<div className="flex flex-wrap items-center gap-3">
							<span className="text-xs font-medium text-teal-400">
								{company.duration}
							</span>
							<span className="flex items-center gap-1 text-xs text-slate-500">
								<FaMapMarkerAlt className="text-[10px]" aria-hidden="true" />
								{company.location}
							</span>
						</div>
					</div>
				</div>

				{/* Chevron */}
				<motion.span
					animate={{ rotate: expanded ? 180 : 0 }}
					transition={{ duration: 0.25 }}
					className="flex shrink-0 items-center justify-center text-slate-400"
				>
					<FaChevronDown className="text-sm" />
				</motion.span>
			</button>

			{/* Divider */}
			{expanded && <div className="mx-5 border-t border-white/10 sm:mx-6" />}

			{/* Projects grid */}
			<AnimatePresence initial={false}>
				{expanded && (
					<motion.div
						key="projects"
						initial={{ height: 0, opacity: 0 }}
						animate={{ height: "auto", opacity: 1 }}
						exit={{ height: 0, opacity: 0 }}
						transition={{ duration: 0.3, ease: "easeInOut" }}
						className="overflow-hidden"
					>
						<div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2 sm:p-6">
							{company.projects.map((project, i) => (
								<ProjectCard key={project.id} project={project} index={i} />
							))}
						</div>
					</motion.div>
				)}
			</AnimatePresence>
		</motion.div>
	);
}

const ProfessionalWork = () => {
	return (
		<div
			className="max-w-6xl m-auto px-4 py-16 sm:px-6 sm:py-24"
			id="professional"
		>
			{/* Section header */}
			<motion.div
				initial={{ opacity: 0, y: 16 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true, amount: 0.3 }}
				transition={{ duration: 0.5 }}
			>
				<span className="inline-block rounded-full border border-teal-400/30 bg-teal-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-teal-300">
					Professional Work
				</span>
				<h2 className="mt-4 flex items-start gap-3 text-3xl font-bold text-white sm:text-4xl">
					<FaLaptopCode className="mt-1 shrink-0 text-2xl text-teal-400 sm:text-3xl" aria-hidden="true" />
					What I&apos;ve built professionally
				</h2>
				<p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400 sm:text-base">
					Real-world projects I contributed to across companies — features shipped, bugs fixed, and systems built end-to-end.
				</p>
			</motion.div>

			{/* Company cards */}
			<div className="mt-10 flex flex-col gap-6">
				{professionalWork.map((company, index) => (
					<CompanyCard key={company.id} company={company} index={index} />
				))}
			</div>
		</div>
	);
};

export default ProfessionalWork;
