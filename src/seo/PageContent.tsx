import { Link } from "react-router-dom";
import { Home, Users, MapPin, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import routes from "./routes.json";

const icons = { home: Home, users: Users, map: MapPin, calendar: CalendarDays };
export default function PageContent({ path, sectionIndex }: { path: string; sectionIndex?: number }) {
  const route = routes.find((entry) => entry.path === path)!;
  const sections = sectionIndex === undefined ? route.sections : [route.sections[sectionIndex]];
  return <section className="bg-accent/30 py-16">
    <div className="container mx-auto px-4 max-w-6xl">
      <div className={`grid grid-cols-1 ${sections.length === 1 ? '' : sections.length === 2 ? 'lg:grid-cols-2' : 'lg:grid-cols-3'} gap-8`}>
        {sections.map((section) => {
          const Icon = icons[section.icon as keyof typeof icons];
          return <article key={section.heading} className="feature-card flex flex-col overflow-hidden min-w-0">
            {section.image && <img src={section.image} alt={section.heading === "Twój domek w Rusinowie" ? "Salon z aneksem kuchennym w domku Biały Szafir" : section.heading === "Na terenie ośrodka" ? "Trawnik i plac zabaw między domkami w Rusinowie" : "Plaża nad Bałtykiem"} width="720" height="480" loading="lazy" decoding="async" className="-mx-6 -mt-6 mb-6 h-48 w-[calc(100%+3rem)] max-w-none object-cover" />}
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-ocean-gradient"><Icon className="h-6 w-6 text-white" aria-hidden="true" /></div>
            <h2 className="mb-4 text-2xl font-bold text-foreground">{section.heading}</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed mb-6">{section.paragraphs.map((text) => <p key={text}>{text}</p>)}</div>
            <div className="mt-auto flex flex-col gap-3">{section.links.map((link) => <Button key={link.href} asChild variant="outline" className="h-auto min-h-11 whitespace-normal border-primary py-3 text-center text-primary hover:bg-primary hover:text-white">
              {link.href.startsWith('/') ? <Link to={link.href}>{link.label}</Link> : <a href={link.href}>{link.label}</a>}
            </Button>)}</div>
          </article>;
        })}
      </div>
    </div>
  </section>;
}
