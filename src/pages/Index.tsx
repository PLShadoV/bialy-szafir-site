import { Link } from "react-router-dom";
import { Users, MapPin } from "lucide-react";
import seoRoutes from "@/seo/routes.json";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Area from "@/components/Area";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useScrollToTop } from "@/hooks/useScrollToTop";

// Home page laid out like Biały Koral: hero → intro with photo → interiors → two photo cards → area → contact.
// The texts stay the SEO texts from routes.json.
const home = seoRoutes.find((route) => route.path === "/")!;
const [cottage, grounds, beach] = home.sections;

const highlights = [
  "4 domki, każdy dla maksymalnie 6 osób",
  "Aneks kuchenny z płytą indukcyjną, zmywarką i ekspresem",
  "Klimatyzacja, telewizja satelitarna, pralka i grill",
  "Bezpłatne Wi-Fi ze światłowodem i prywatny parking",
];

const interiors = [
  { n: 3, label: "Salon z aneksem kuchennym" },
  { n: 5, label: "Aneks kuchenny" },
  { n: 7, label: "Sypialnia z podwójnym łóżkiem" },
  { n: 9, label: "Łazienka z prysznicem" },
];

const cards = [
  { section: grounds, Icon: Users, alt: "Trawnik i plac zabaw między domkami w Rusinowie" },
  { section: beach, Icon: MapPin, alt: "Plaża nad Bałtykiem" },
];

const Index = () => {
  useScrollToTop();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />

        <section className="container grid items-center gap-8 px-5 py-12 md:grid-cols-2 md:gap-12 md:py-20">
          <Link to="/galeria" className="group relative block overflow-hidden rounded-lg bg-muted">
            <img
              src="/media/gallery-12-720.webp"
              srcSet="/media/gallery-12-360.webp 360w, /media/gallery-12-720.webp 720w"
              sizes="(min-width: 768px) 50vw, 100vw"
              alt="Biały domek z tarasem przy drzewach"
              width={720}
              height={540}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full object-cover"
            />
            <span className="absolute bottom-4 left-4 rounded-md bg-primary px-4 py-3 text-sm font-medium text-white group-hover:bg-primary-hover">
              Obejrzyj galerię
            </span>
          </Link>
          <div className="md:order-first">
            <h2 className="display-title text-balance text-4xl md:text-5xl">{cottage.heading}</h2>
            <p className="mt-4 max-w-xl text-pretty leading-relaxed text-muted-foreground">{cottage.paragraphs[0]}</p>
            <p className="mt-3 max-w-xl text-pretty leading-relaxed text-muted-foreground">{cottage.paragraphs[1]}</p>
            <ul className="mt-6 divide-y divide-border border-y border-border text-sm font-medium md:text-base">
              {highlights.map((item) => <li key={item} className="py-3">{item}</li>)}
            </ul>
          </div>
        </section>

        <section className="container px-5 pb-12 md:pb-20">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="display-title text-balance text-3xl md:text-4xl">Wnętrza domków</h2>
              <p className="mt-3 max-w-xl text-pretty leading-relaxed text-muted-foreground">{cottage.paragraphs[2]}</p>
            </div>
            <Link to="/galeria" className="inline-flex min-h-11 items-center rounded-md border border-primary px-4 text-sm font-medium text-primary hover:bg-primary hover:text-white">
              Więcej zdjęć w galerii
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {interiors.map(({ n, label }) => (
              <Link to="/galeria" key={n} className="group relative block overflow-hidden rounded-lg bg-muted">
                <img
                  src={`/media/gallery-${n}-360.webp`}
                  srcSet={`/media/gallery-${n}-360.webp 360w, /media/gallery-${n}-720.webp 720w`}
                  sizes="(min-width: 768px) 25vw, 50vw"
                  alt={label}
                  width={360}
                  height={450}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary/85 to-transparent px-3 pb-3 pt-8 text-sm font-medium text-white">{label}</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="bg-accent/30 py-16">
          <div className="container mx-auto px-4">
            <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-2">
              {cards.map(({ section, Icon, alt }) => (
                <Card key={section.heading} className="flex flex-col overflow-hidden shadow-soft">
                  <div className="aspect-video overflow-hidden">
                    <img src={section.image} srcSet={section.image.includes("/gallery-") ? `${section.image.replace("-720", "-360")} 360w, ${section.image} 720w` : `${section.image} 720w, ${section.image.replace("-720", "-1440")} 1440w`} sizes="(min-width: 1024px) 560px, 100vw"
                      alt={alt} width={720} height={405} loading="lazy" decoding="async" className="h-full w-full object-cover" />
                  </div>
                  <CardContent className="flex flex-1 flex-col p-6">
                    <div className="mb-4 flex items-center gap-4">
                      <div className="rounded-full bg-ocean-gradient p-3"><Icon aria-hidden="true" className="h-6 w-6 text-white" /></div>
                      <h2 className="text-xl font-bold text-foreground">{section.heading}</h2>
                    </div>
                    <div className="space-y-3 leading-relaxed text-muted-foreground">
                      {section.paragraphs.map((text) => <p key={text}>{text}</p>)}
                    </div>
                    <div className="mt-6 flex flex-wrap gap-3">
                      {section.links.map((link) => (
                        <Button key={link.href} asChild variant="outline" className="min-h-11 border-primary text-primary hover:bg-primary hover:text-white">
                          <Link to={link.href}>{link.label}</Link>
                        </Button>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <Area address="ul. Sosnowa 19, 76-107 Rusinowo" imageBase="/media/okolica" />

        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
