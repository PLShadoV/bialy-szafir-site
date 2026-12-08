import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ChevronDown, Menu, X, Gem, ArrowUpRight } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// Layout and look follow Biały Koral: navy bar, wordmark with icon, sand "Rezerwacja" pill.
const navigation = [
  { name: "Strona główna", href: "/" },
  { name: "Galeria", href: "/galeria" },
  { name: "Cennik", href: "/cennik" },
  { name: "Okolica", href: "/okolica" },
  { name: "Kontakt", href: "/kontakt" },
  { name: "Rezerwacja", href: "/rezerwacja" },
];

const centerLinks = [
  { name: "Biała Perła", href: "https://perlarusinowo.pl" },
  { name: "Biały Koral", href: "https://koralrusinowo.pl" },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <header className="sticky top-0 z-50 border-b border-white/15 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="flex h-[4.25rem] items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <Gem aria-hidden="true" className="size-6 text-secondary" />
            <span className="display-title whitespace-nowrap text-3xl leading-none">Biały Szafir</span>
          </Link>

          <nav aria-label="Nawigacja główna" className="hidden items-center gap-4 lg:flex xl:gap-6">
            {navigation.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className={`inline-flex min-h-11 items-center gap-2 whitespace-nowrap text-sm font-medium transition-colors ${
                  item.href === "/rezerwacja"
                    ? "rounded-md bg-secondary px-4 text-secondary-foreground hover:bg-white"
                    : pathname === item.href
                      ? "underline underline-offset-8"
                      : "text-white/85 hover:text-white"
                }`}
              >
                {item.name}
                {item.href === "/rezerwacja" && <ArrowUpRight aria-hidden="true" className="size-4" />}
              </Link>
            ))}

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="flex items-center gap-1 text-white/85 hover:bg-white/10 hover:text-white">
                  Nasze ośrodki
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem asChild>
                  <Link to="/nasze-osrodki" className="cursor-pointer">Wszystkie ośrodki</Link>
                </DropdownMenuItem>
                {centerLinks.map((center) => (
                  <DropdownMenuItem key={center.name} asChild>
                    <a href={center.href} target="_blank" rel="noopener noreferrer" className="cursor-pointer">
                      {center.name}
                    </a>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>

          <Button
            variant="ghost"
            size="sm"
            className="min-h-11 min-w-11 text-white hover:bg-white/10 hover:text-white lg:hidden"
            aria-label={isMenuOpen ? "Zamknij menu" : "Otwórz menu"}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="max-h-[calc(100dvh-4.25rem)] overflow-y-auto border-t border-border bg-background text-foreground lg:hidden">
          <div className="container mx-auto space-y-1 px-4 pb-3 pt-2">
            {navigation.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className="block px-3 py-2 text-base font-medium text-foreground transition-colors hover:text-primary"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <div className="border-t border-border pt-2">
              <Link to="/nasze-osrodki" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 text-sm font-medium text-muted-foreground hover:text-primary">
                Nasze ośrodki
              </Link>
              {centerLinks.map((center) => (
                <a
                  key={center.name}
                  href={center.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block px-6 py-2 text-sm text-foreground transition-colors hover:text-primary"
                >
                  {center.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
