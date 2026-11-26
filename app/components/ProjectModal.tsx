"use client";

import Image from "next/image";
import { PROJECTS } from "../lib/site";
import { useEffect } from "react";
import { useLanguage } from "../lib/i18n/LanguageProvider";

type Project = (typeof PROJECTS)[number];

export function ProjectModal({
	project, onClose
}: {
	project: Project | null;
	onClose: () => void;
}) {
	const { t } = useLanguage();

	useEffect(() => {
		if (!project) return;
		document.body.style.overflow = "hidden";
		const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
		window.addEventListener("keydown", onKey);
		return () => {
			document.body.style.overflow = "";
			window.removeEventListener("keydown", onKey);
		};
	}, [project, onClose]);

	if (!project) return null;

	return(
		<div
			role="dialog"
			aria-modal ="true"
			aria-labelledby="project-modal-title"
			className="fixed inset-0 z-[60] flex items-center justify-center p-4"
		>
			<div
				className="absolute inset-0 bg-black/60 backdrop-blur-sm"
				onClick={onClose}
			/>

			<div className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-xl">
				<div className={`relative aspect-[4/3] bg-gradient-to-br ${project.from} ${project.to}`}>
					{project.image && (
						<Image
							src={project.image}
							alt={project.title}
							fill
							className="object-cover"
						/>
					)}
					<button
						type="button"
						onClick={onClose}
						aria-label={t.projectModal.close}
						className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/40 text-white"
					>
						✕
					</button>
				</div>

				<div className="p-6">
					<span className="text-xs font-semibold uppercase tracking-wider text-brand">
						{t.projectTypes[project.type]}
					</span>
					<h3
						id="project-modal-title"
						className="mt-2 font-display text-2xl font-bold uppercase text-ink"
					>
						{project.title}
					</h3>
					{project.description && (
						<p className="mt-3 text-sm leading-relaxed text-ink/60">
							{project.description}
						</p>
					)}
					<dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
						<div>
							<dt className="text-ink/40">{t.projectModal.location}</dt>
							<dd className="font-semibold text-ink">{project.location}</dd>
						</div>
						<div>
							<dt className="text-ink/40">{t.projectModal.year}</dt>
							<dd className="font-semibold text-ink">{project.year}</dd>
						</div>
						<div>
							<dt className="text-ink/40">{t.projectModal.scope}</dt>
							<dd className="font-semibold text-ink">{project.scope}</dd>
						</div>
					</dl>
				</div>
			</div>
		</div>
	)
}