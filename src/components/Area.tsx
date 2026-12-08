import { Navigation, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

// "Okolica Rusinowa" as on Biały Koral. Photos: Wikimedia Commons (CC BY-SA 4.0), credited on each photo.
// Distances by car from ul. Sosnowa in Rusinowo (OpenStreetMap routing).
const places = [
  { key: "jaroslawiec", name: "Jarosławiec", distance: "ok. 4 km", text: "Latarnia morska z tarasem widokowym, nadmorski deptak i aquapark.",
    credit: { author: "Henryk Bielamowicz", href: "https://commons.wikimedia.org/wiki/File:Jaros%C5%82awiec,_latarnia_morska_(HB3).jpg" } },
  { key: "darlowo", name: "Darłowo", distance: "ok. 16 km", text: "Zamek Książąt Pomorskich nad Wieprzą, stare miasto i port w Darłówku.",
    credit: { author: "Karol Szejner", href: "https://commons.wikimedia.org/wiki/File:Dar%C5%82owo_-_Zamek_Ksi%C4%85%C5%BC%C4%85t_Pomorskich.jpg" } },
  { key: "ustka", name: "Ustka", distance: "ok. 29 km", text: "Promenada, port i szeroka plaża. Dobry pomysł na jednodniowy wypad.",
    credit: { author: "Kritzolina", href: "https://commons.wikimedia.org/wiki/File:Strand_von_Ustka_6%272013_02.JPG" } },
];

const Area = ({ address, imageBase }: { address: string; imageBase: string }) => (
  <section className="bg-sky-gradient py-16">
    <div className="container mx-auto px-4">
      <div className="mx-auto mb-8 flex max-w-6xl flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="display-title text-balance text-3xl md:text-4xl">Okolica Rusinowa</h2>
          <p className="mt-3 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
            Do plaży dojdziesz ok. 600 m przez las. Na wycieczkę samochodem albo rowerem warto wybrać się tutaj:
          </p>
        </div>
        <a
          href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`}
          target="_blank"
          rel="noopener"
          className="inline-flex min-h-11 items-center gap-2 rounded-md bg-primary px-5 font-medium text-white hover:bg-primary-hover"
        >
          <Navigation aria-hidden="true" className="size-4" />
          Prowadź do nas
        </a>
      </div>
      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
        {places.map((place) => (
          <Card key={place.key} className="overflow-hidden shadow-soft">
            <div className="relative aspect-[4/3]">
              <img
                src={`${imageBase}/${place.key}-480.webp`}
                srcSet={`${imageBase}/${place.key}-480.webp 480w, ${imageBase}/${place.key}-800.webp 800w`}
                sizes="(min-width: 768px) 33vw, 100vw"
                alt={place.name}
                width={480}
                height={360}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
              <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-primary">{place.distance}</span>
              <a href={place.credit.href} target="_blank" rel="noopener" className="absolute bottom-1.5 right-2 rounded bg-black/45 px-1.5 py-0.5 text-[10px] leading-tight text-white/85 hover:text-white">
                Fot. {place.credit.author}, Wikimedia Commons, CC BY-SA 4.0
              </a>
            </div>
            <CardContent className="p-5">
              <h3 className="text-lg font-bold text-foreground">{place.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{place.text}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <p className="mx-auto mt-6 flex max-w-6xl items-center gap-2 text-sm text-muted-foreground">
        <MapPin aria-hidden="true" className="size-4 shrink-0" /> {address}
      </p>
    </div>
  </section>
);

export default Area;
