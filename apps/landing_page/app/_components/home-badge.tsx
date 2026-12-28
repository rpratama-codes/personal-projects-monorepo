"use client";

import "./home-badge.sass";

export interface HomeBadgeProps {
	badgeName: string;
	image: string;
	link: string;
}

export function HomeBadge({ badgeName, image, link }: HomeBadgeProps) {
	return (
		<a
			href={link}
			target="_blank"
			rel="noopener noreferrer"
			className="group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/40 rounded-lg"
		>
			<div className="outer-badge">
				<div className="flex rounded-md shadow-sm w-32 border border-current/15 overflow-hidden">
					<img className="w-full rounded-md" src={image} alt={badgeName} />
				</div>
				<p className="text-sm font-medium tracking-[-0.005em] text-foreground/80 group-hover:text-foreground transition-colors">
					{badgeName}
				</p>
			</div>
		</a>
	);
}
