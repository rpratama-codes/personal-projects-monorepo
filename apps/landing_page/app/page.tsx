"use client";

import { IBM_Plex_Serif, Poppins } from "next/font/google";
import { HomeBadge } from "./_components/home-badge";

const ibmPlexSerif = IBM_Plex_Serif({
	subsets: ["latin"],
	weight: ["100", "200", "300", "400", "500", "600", "700"],
});

const poppins = Poppins({
	subsets: ["latin"],
	weight: ["100", "200", "300", "400", "500", "600", "700"],
});

export default function Home() {
	return (
		<main className="flex justify-center items-center min-h-screen px-4 py-12 md:py-20">
			<div className="flex flex-col justify-center items-center gap-4 text-center max-w-4xl w-full">
				<h1
					className={`${ibmPlexSerif.className} font-bold text-3xl sm:text-4xl md:text-5xl leading-tight`}
				>
					Rizqi Pratama
				</h1>

				<div className="w-16 h-0.5 bg-current opacity-30 my-2" />

				<p
					className={`${poppins.className} font-light text-base sm:text-xl md:text-2xl max-w-2xl leading-relaxed`}
				>
					Trusted Site Reliability Engineer / DevOps Engineer.
				</p>

				<div
					className={`${poppins.className} font-light w-full justify-center flex flex-wrap gap-3 sm:gap-4 mt-4`}
				>
					{[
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
					].map((item, index) => (
						<HomeBadge
							key={index}
							badgeName={item.text}
							image={item.image}
							link={item.link}
						/>
					))}
				</div>
			</div>
		</main>
	);
}
