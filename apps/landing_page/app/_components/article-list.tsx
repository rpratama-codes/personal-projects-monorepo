"use client";

import { useMemo, useState } from "react";
import type { BlogArticle, BlogSourceId } from "../_lib/blogger";

type FilterOption = "all" | BlogSourceId;

const INITIAL_VISIBLE_COUNT = 6;

const DATE_FORMATTER = new Intl.DateTimeFormat("en-US", {
	year: "numeric",
	month: "short",
	day: "numeric",
	timeZone: "UTC",
});

function formatPublishedDate(isoDate: string): string {
	if (!isoDate) return "";
	const timestamp = Date.parse(isoDate);
	if (Number.isNaN(timestamp)) return "";
	return DATE_FORMATTER.format(new Date(timestamp));
}

export interface ArticleListProps {
	articles: BlogArticle[];
}

export function ArticleList({ articles }: ArticleListProps) {
	const [activeFilter, setActiveFilter] = useState<FilterOption>("all");
	const [expanded, setExpanded] = useState(false);

	const counts = useMemo(() => {
		let tech = 0;
		let life = 0;
		for (const article of articles) {
			if (article.source.id === "tech") tech += 1;
			else if (article.source.id === "life") life += 1;
		}
		return { all: articles.length, tech, life };
	}, [articles]);

	const filteredArticles = useMemo(() => {
		if (activeFilter === "all") return articles;
		return articles.filter((article) => article.source.id === activeFilter);
	}, [articles, activeFilter]);

	const visibleArticles = expanded
		? filteredArticles
		: filteredArticles.slice(0, INITIAL_VISIBLE_COUNT);

	const hasMore = filteredArticles.length > INITIAL_VISIBLE_COUNT;

	const filterTabs: Array<{ id: FilterOption; label: string; count: number }> =
		[
			{ id: "all", label: "All", count: counts.all },
			{ id: "tech", label: "Tech Blog", count: counts.tech },
			{ id: "life", label: "Life Blog", count: counts.life },
		];

	return (
		<section
			aria-labelledby="latest-articles-heading"
			className="w-full max-w-3xl mt-14 sm:mt-20 text-left"
		>
			<div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-current/15">
				<div>
					<h2
						id="latest-articles-heading"
						className="font-serif font-semibold text-2xl sm:text-[1.75rem] tracking-[-0.02em] leading-tight"
					>
						Latest Articles
					</h2>
					<p className="text-sm text-foreground/60 mt-1.5 leading-normal">
						Recent writings from my tech and life blogs.
					</p>
				</div>

				<div
					role="tablist"
					aria-label="Filter articles by blog"
					className="flex items-center gap-1.5 flex-wrap"
				>
					{filterTabs.map((tab) => {
						const isActive = activeFilter === tab.id;
						return (
							<button
								key={tab.id}
								type="button"
								role="tab"
								aria-selected={isActive}
								onClick={() => {
									setActiveFilter(tab.id);
									setExpanded(false);
								}}
								className={`px-3 py-1.5 rounded-full text-xs sm:text-[0.8125rem] tracking-[-0.005em] transition-colors cursor-pointer border ${
									isActive
										? "bg-foreground text-background border-foreground font-medium"
										: "border-current/15 text-foreground/75 hover:text-foreground hover:border-current/35 font-normal"
								}`}
							>
								{tab.label}
								<span
									className={`ml-1.5 font-mono text-[11px] tabular-nums ${
										isActive ? "opacity-80" : "opacity-55"
									}`}
								>
									{tab.count}
								</span>
							</button>
						);
					})}
				</div>
			</div>

			{filteredArticles.length === 0 ? (
				<div className="py-10 text-center border border-dashed border-current/15 rounded-xl mt-6 px-4">
					<p className="text-sm text-foreground/70 leading-relaxed">
						No articles available right now. You can visit the blogs directly:
					</p>
					<div className="flex justify-center gap-4 mt-3 text-sm font-medium">
						<a
							href="https://tech.rpratama.web.id"
							target="_blank"
							rel="noopener noreferrer"
							className="underline underline-offset-4 hover:opacity-75"
						>
							tech.rpratama.web.id ↗
						</a>
						<a
							href="https://life.rpratama.web.id"
							target="_blank"
							rel="noopener noreferrer"
							className="underline underline-offset-4 hover:opacity-75"
						>
							life.rpratama.web.id ↗
						</a>
					</div>
				</div>
			) : (
				<ul className="divide-y divide-current/10 mt-1">
					{visibleArticles.map((article) => {
						const formattedDate = formatPublishedDate(article.publishedAt);
						const isTech = article.source.id === "tech";

						return (
							<li key={article.id}>
								<a
									href={article.url}
									target="_blank"
									rel="noopener noreferrer"
									className="group flex items-start justify-between gap-4 sm:gap-6 py-5 sm:py-6 px-3 -mx-3 rounded-xl transition-colors hover:bg-current/[0.03]"
								>
									<div className="min-w-0 flex-1 max-w-[62ch]">
										<div className="flex items-center flex-wrap gap-x-2.5 gap-y-1.5 mb-2">
											<span
												className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] uppercase tracking-[0.04em] font-medium border ${
													isTech
														? "text-sky-700 bg-sky-500/10 border-sky-500/20 dark:text-sky-300"
														: "text-emerald-700 bg-emerald-500/10 border-emerald-500/20 dark:text-emerald-300"
												}`}
											>
												{article.source.name}
											</span>

											{formattedDate && (
												<time
													dateTime={article.publishedAt}
													className="font-mono text-xs tabular-nums text-foreground/55"
												>
													{formattedDate}
												</time>
											)}

											{article.tags.map((tag) => (
												<span
													key={tag}
													className="font-mono text-[11px] text-foreground/50 hidden sm:inline"
												>
													#{tag}
												</span>
											))}
										</div>

										<h3 className="font-serif font-medium text-lg sm:text-[1.25rem] leading-[1.35] tracking-[-0.015em] text-pretty group-hover:underline underline-offset-4 decoration-current/35">
											{article.title}
											<span
												aria-hidden="true"
												className="inline-block ml-1.5 font-sans text-sm text-foreground/40 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground/85"
											>
												↗
											</span>
										</h3>

										{article.excerpt && (
											<p className="mt-2 text-[0.9375rem] text-foreground/68 leading-[1.65] text-pretty line-clamp-2">
												{article.excerpt}
											</p>
										)}
									</div>

									{article.thumbnail && (
										<div className="shrink-0 w-24 h-18 sm:w-32 sm:h-22 rounded-lg overflow-hidden border border-current/10 bg-current/5 mt-1">
											<img
												src={article.thumbnail}
												alt=""
												loading="lazy"
												className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
											/>
										</div>
									)}
								</a>
							</li>
						);
					})}
				</ul>
			)}

			{hasMore && (
				<div className="mt-5 flex justify-center">
					<button
						type="button"
						onClick={() => setExpanded((prev) => !prev)}
						className="px-4 py-2 rounded-full text-xs sm:text-[0.8125rem] font-medium tracking-[-0.005em] border border-current/15 hover:border-current/35 text-foreground/75 hover:text-foreground transition-colors cursor-pointer"
					>
						{expanded
							? "Show fewer articles"
							: `Show all ${filteredArticles.length} articles`}
					</button>
				</div>
			)}

			<div className="mt-6 pt-4 border-t border-current/10 flex flex-wrap items-center justify-between gap-2 text-xs text-foreground/55">
				<span className="font-mono text-[11px]">Powered by Blogger API</span>
				<div className="flex items-center gap-4 font-medium">
					<a
						href="https://tech.rpratama.web.id"
						target="_blank"
						rel="noopener noreferrer"
						className="hover:text-foreground underline underline-offset-4 transition-colors"
					>
						Tech Blog ↗
					</a>
					<a
						href="https://life.rpratama.web.id"
						target="_blank"
						rel="noopener noreferrer"
						className="hover:text-foreground underline underline-offset-4 transition-colors"
					>
						Life Blog ↗
					</a>
				</div>
			</div>
		</section>
	);
}
