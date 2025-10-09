"use client";

import { IBM_Plex_Serif, Poppins } from "next/font/google";
import { HomeBadge } from "./_components/home-badge";
import { useEffect, useState } from "react";

const ibmPlexSerif = IBM_Plex_Serif({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700"],
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700"],
});

export default function Home() {
  const [systemTheme, setSystemTheme] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("light");

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  // useEffect(() => {
  //   const mq = window.matchMedia("(prefers-color-scheme: dark)");
  //   if (mq.matches && systemTheme) {
  //     setTheme("dark");
  //   }
  //   document.documentElement.setAttribute("data-theme", theme);
  // }, [theme, systemTheme]);

  return (
    <div className="flex justify-center mt-20 lg:mt-52  ">
      <div className="flex flex-col justify-center items-center gap-4">
        <p
          className={`${ibmPlexSerif.className} font-bold text-5xl text-center`}
        >
          Rizqi Pratama
        </p>
        {/* <button onClick={toggleTheme}>Toggle Theme</button> */}
        {/* <p>__________</p> */}

        <p className={`${poppins.className} font-light text-2xl text-center w`}>
          In Building data backbone a.k.a Backend.
        </p>

        <div
          className={`${poppins.className} font-light mx-auto w-full justify-center flex flex-wrap`}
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
          ].map((item, index) => {
            return (
              <HomeBadge key={index} badgeName={item.text} image={item.image} link={item.link} />
            );
          })}
        </div>
      </div>
    </div>
  );
}
