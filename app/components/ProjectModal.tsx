"use client";

import Image from "next/image";
import { PROJECTS } from "../lib/site";
import { useEffect, useState } from "react";
import { useLanguage } from "../lib/i18n/LanguageProvider";

type Project = (typeof PROJECTS)[number];

export function ProjectModal({
	project, onClose
}: {
	project: Project | null;
	onClose: () => void;
}) {
	const { t } = useLanguage();
	const [activeImage, setActiveImage] = useState(0);

	useEffect(() => {
		setActiveImage(0);
	}, [project]);

	useEffect(() => {
		if (!project) return;
		document.body.style.overflow = "hidden";
		const images = project.images;
		const onKey = (e: KeyboardEvent) => {
			if (e.key === "Escape") onClose();
			if (e.key === "ArrowRight") {
				setActiveImage((i) => (i + 1) % images.length);
			}
			if (e.key === "ArrowLeft") {
				setActiveImage((i) => (i - 1 + images.length) % images.length);
			}
		};
		window.addEventListener("keydown", onKey);
		return () => {
			document.body.style.overflow = "";
			window.removeEventListener("keydown", onKey);
		};
	}, [project, onClose]);

	if (!project) return null;

	const images = project.images;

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
					<Image
						key={images[activeImage]}
						src={images[activeImage]}
						alt={`${project.title} ${activeImage + 1}`}
						fill
						className="object-cover"
					/>
					<button
						type="button"
						onClick={onClose}
						aria-label={t.projectModal.close}
						className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/40 text-white"
					>
						✕
					</button>
					{images.length > 1 && (
						<>
							<button
								type="button"
								onClick={() =>
									setActiveImage((i) => (i - 1 + images.length) % images.length)
								}
								aria-label="Previous image"
								className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-white"
							>
								‹
							</button>
							<button
								type="button"
								onClick={() => setActiveImage((i) => (i + 1) % images.length)}
								aria-label="Next image"
								className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-white"
							>
								›
							</button>
							<div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
								{images.map((img, i) => (
									<button
										key={img}
										type="button"
										onClick={() => setActiveImage(i)}
										aria-label={`Show image ${i + 1}`}
										className={`h-1.5 rounded-full transition-all ${
											i === activeImage ? "w-5 bg-white" : "w-1.5 bg-white/50"
										}`}
									/>
								))}
							</div>
						</>
					)}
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