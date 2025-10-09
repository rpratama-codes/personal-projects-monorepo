"use client";

import "./home-badge.sass";

export interface HomeBadgeProps {
  badgeName: string;
  image: string;
  link: string;
}

export function HomeBadge({ badgeName, image, link }: HomeBadgeProps) {
  return (
    <a href={link} target="_blank">
      <div className="outer-badge">
        <div className="flex rounded-md shadow-sm w-32 border border-gray-300">
          <img
            className="w-full rounded-md shadow-md"
            src={image}
            alt="portfolio"
          />
        </div>
        <div>
          <p>{badgeName}</p>
        </div>
      </div>
    </a>
  );
}
