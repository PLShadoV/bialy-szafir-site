import routes from "@/seo/routes.json";
import { useLocation } from "react-router-dom";

interface PageHeroProps {
  title: string;
  description: string;
  backgroundImage: string;
}

// Subpage header as on Biały Koral: wide photo, navy shade, title and text aligned left at the bottom.
const PageHero = ({ title, description, backgroundImage }: PageHeroProps) => {
  const { pathname } = useLocation();
  const hero = routes.find((route) => route.path === pathname.replace(/\/$/, ""))?.hero;
  const stem = hero?.file.replace(/\.jpg$/, "");
  return (
    <section className="relative isolate overflow-hidden bg-primary text-white">
      <img
        src={stem ? `/media/${stem}-1440.webp` : backgroundImage}
        srcSet={stem ? `/media/${stem}-720.webp 720w, /media/${stem}-1440.webp 1440w` : undefined}
        sizes="100vw"
        alt=""
        width={hero?.width}
        height={hero?.height}
        fetchPriority="high"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-primary/85 via-primary/35 to-primary/10 md:bg-gradient-to-r md:from-primary/80 md:via-primary/35 md:to-transparent" />
      <div className="container flex min-h-[17rem] flex-col justify-end px-5 pb-9 pt-24 md:min-h-[26rem] md:pb-14">
        <h1 className="display-title max-w-4xl text-balance text-4xl leading-[1.05] [text-shadow:0_2px_14px_rgba(8,28,76,.55)] md:text-6xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-pretty text-white/95 [text-shadow:0_1px_8px_rgba(8,28,76,.7)] md:text-lg">{description}</p>
      </div>
    </section>
  );
};

export default PageHero;
