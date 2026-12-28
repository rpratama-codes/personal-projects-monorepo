import { ArticleList } from "./_components/article-list";
import { HomeBadge } from "./_components/home-badge";
import { getBlogArticles } from "./_lib/blogger";

export const revalidate = 3600;

const PORTAL_LINKS = [
	{
		text: "Portfolio",
		link: "https://portfolio.rpratama.web.id",
		image: "media/portfolio.webp",
	},
	{
		text: "Github",
		link: "https://github.com/rpratama-codes",
		image: "media/github.png",
	},
	{
		text: "Tech Blog",
		link: "https://tech.rpratama.web.id",
		image: "media/tech-blog.png",
	},
	{
		text: "Life Blog",
		link: "https://life.rpratama.web.id",
		image: "media/life-blog.png",
	},
] as const;

export default async function Home() {
	const { articles } = await getBlogArticles();

	return (
		<main
			className="flex justify-center min-h-screen px-5 sm:px-6 py-14 md:py-24"
			id="a"
		>
			<div className="flex flex-col items-center pt-[4%] gap-4 text-center max-w-4xl w-full">
				<header className="flex flex-col items-center gap-3.5 max-w-2xl">
					<h1 className="font-serif font-semibold text-4xl sm:text-5xl md:text-[3.5rem] tracking-[-0.025em] leading-[1.1] text-balance">
						Rizqi Pratama
					</h1>

					<div className="w-12 h-px bg-current opacity-25 my-1" />

					<p className="font-sans text-base sm:text-lg md:text-[1.1875rem] font-normal text-foreground/70 max-w-xl leading-relaxed tracking-[-0.005em] text-balance">
						Trusted Site Reliability Engineer / DevOps Engineer / IT Consultant.
					</p>
				</header>

				<nav
					aria-label="Portal links"
					className="w-full justify-center flex flex-wrap gap-3 sm:gap-5 mt-5"
				>
					{PORTAL_LINKS.map((item) => (
						<HomeBadge
							key={item.text}
							badgeName={item.text}
							image={item.image}
							link={item.link}
						/>
					))}
				</nav>

				<ArticleList articles={articles} />
			</div>
		</main>
	);
}
