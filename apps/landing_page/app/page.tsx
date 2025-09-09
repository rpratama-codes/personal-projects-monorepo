import { IBM_Plex_Serif, IBM_Plex_Sans } from "next/font/google";

const ibmPlexSerif = IBM_Plex_Serif({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700"],
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700"],
});

export default async function Home() {
  return (
    <div className="flex justify-center items-center mt-52">
      <div className="flex flex-col justify-center items-center gap-4">
        <p
          className={`${ibmPlexSerif.className} font-bold text-5xl text-center`}
        >
          Rizqi Pratama
        </p>
        <p>__________</p>

        <p
          className={`${ibmPlexSans.className} font-light text-2xl text-center`}
        >
          In Building data backbone a.k.a Backend.
        </p>

        <div
          className={`${ibmPlexSans.className} font-light text-md flex justify-center items-center gap-4 mt-4 underline underline-offset-4`}
        >
          {[
            { text: "Portfolio", link: "https://portfolio.rpratama.web.id" },
            { text: "Github", link: "https://github.com/rpratama-codes" },
            { text: "Tech Blog", link: "https://tech.rpratama.web.id" },
            { text: "Life Blog", link: "https://life.rpratama.web.id" },
          ].map((item, index) => {
            return (
              <a key={index} href={item.link} className="hover:font-bold">
                {item.text}
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}
