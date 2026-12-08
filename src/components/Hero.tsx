import seoRoutes from "@/seo/routes.json";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

// Hero as on Biały Koral: one large photo, navy shade from the left, title and two buttons aligned left.
// On phones the photo sits above the text instead of under it.
const home = seoRoutes.find((route) => route.path === "/")!;
const stem = home.hero.file.replace(/\.jpg$/, "");

const Hero = () => (
  <section className="relative isolate grid overflow-hidden bg-primary text-primary-foreground lg:min-h-[min(730px,78svh)] lg:items-end">
    <img
      src={`/media/${stem}-1440.webp`}
      srcSet={`/media/${stem}-720.webp 720w, /media/${stem}-1440.webp 1440w`}
      sizes="100vw"
      alt="Plac zabaw i trawnik między domkami Biały Szafir w Rusinowie"
      width={home.hero.width}
      height={home.hero.height}
      fetchPriority="high"
      className="h-[clamp(13rem,55vw,28rem)] w-full object-cover object-center lg:absolute lg:inset-0 lg:-z-20 lg:h-full"
    />
    <div className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-primary via-primary/60 to-transparent lg:block" />
    <div className="container px-5 pb-10 pt-7 lg:pb-20 lg:pt-28">
      <h1 className="display-title max-w-3xl text-balance text-[clamp(2.25rem,5.6vw,5.5rem)] leading-[1.05]">{home.h1}</h1>
      <p className="mt-4 max-w-md text-pretty leading-relaxed text-white/90 lg:mt-6 lg:max-w-lg lg:text-lg">{home.paragraphs[0]}</p>
      <div className="mt-6 flex flex-wrap gap-3 lg:mt-8">
        <Button asChild variant="secondary" size="lg" className="px-4 sm:px-6">
          <Link to="/rezerwacja">Zarezerwuj teraz<ArrowRight aria-hidden="true" /></Link>
        </Button>
        <Button asChild size="lg" className="border border-white/60 bg-primary/60 px-4 hover:bg-primary-hover sm:px-6">
          <Link to="/galeria">Obejrzyj domki</Link>
        </Button>
      </div>
    </div>
  </section>
);

export default Hero;
