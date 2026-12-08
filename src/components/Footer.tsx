import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, CalendarCheck } from "lucide-react";

// Same footer as Biały Koral: navy, contact + location, and on phones a fixed bar with "Zadzwoń" / "Rezerwuj".
const Footer = () => (
  <footer className="bg-primary pb-20 text-primary-foreground md:pb-0">
    <nav aria-label="Szybki kontakt" className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-white/15 bg-primary/95 px-3 pb-[max(0.6rem,env(safe-area-inset-bottom))] pt-2.5 backdrop-blur md:hidden">
      <a href="tel:+48504201117" className="flex min-h-12 items-center justify-center gap-2 rounded-md border border-white/40 text-sm font-semibold text-white">
        <Phone aria-hidden="true" className="h-4 w-4" />Zadzwoń
      </a>
      <Link to="/rezerwacja" className="flex min-h-12 items-center justify-center gap-2 rounded-md bg-secondary text-sm font-semibold text-secondary-foreground">
        <CalendarCheck aria-hidden="true" className="h-4 w-4" />Rezerwuj
      </Link>
    </nav>
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div>
          <h2 className="mb-4 text-xl font-semibold">Skontaktuj się z nami</h2>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <Mail aria-hidden="true" className="h-5 w-5" />
              <a href="mailto:info@szafirrusinowo.pl" className="transition-colors hover:text-accent">info@szafirrusinowo.pl</a>
            </div>
            <div className="flex items-center gap-3">
              <Phone aria-hidden="true" className="h-5 w-5" />
              <a href="tel:+48504201117" className="transition-colors hover:text-accent">+48 504 201 117</a>
            </div>
          </div>
        </div>
        <div>
          <h2 className="mb-4 text-xl font-semibold">Lokalizacja</h2>
          <div className="flex items-start gap-3">
            <MapPin aria-hidden="true" className="mt-1 h-5 w-5" />
            <div>
              <p>ul. Sosnowa 19</p>
              <p>76-107 Rusinowo</p>
              <p>Polska</p>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/15 pt-8 text-sm">
        <span className="text-white/70">Nasze ośrodki:</span>
        <a href="https://perlarusinowo.pl" target="_blank" rel="noopener noreferrer" className="hover:text-accent">Biała Perła</a>
        <a href="https://koralrusinowo.pl" target="_blank" rel="noopener noreferrer" className="hover:text-accent">Biały Koral</a>
      </div>
      <div className="mt-6 border-t border-white/15 pt-6 text-center text-sm">
        <p>&copy; {new Date().getFullYear()} Biały Szafir. Wszelkie prawa zastrzeżone.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
