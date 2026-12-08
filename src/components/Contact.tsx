import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Map from "./Map";

// Contact block as on Biały Koral: three cards with a round navy icon, then one button.
const items = [
  { Icon: Mail, title: "Napisz do nas", body: <a href="mailto:info@szafirrusinowo.pl" className="text-primary hover:text-primary-hover">info@szafirrusinowo.pl</a> },
  { Icon: Phone, title: "Zadzwoń", body: <a href="tel:+48504201117" className="text-primary hover:text-primary-hover">+48 504 201 117</a> },
  { Icon: MapPin, title: "Odwiedź nas", body: <p className="text-muted-foreground">ul. Sosnowa 19<br />76-107 Rusinowo</p> },
];

const Contact = ({ showMap = true }: { showMap?: boolean }) => (
  <section id="kontakt" className="scroll-mt-20 bg-background py-16">
    <div className="container mx-auto px-4">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-primary md:text-4xl">Skontaktuj się z nami</h2>
          <p className="text-lg text-muted-foreground">Masz pytania o termin albo dojazd? Chętnie pomożemy.</p>
        </div>
        <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {items.map(({ Icon, title, body }) => (
            <Card key={title} className="shadow-soft transition-all duration-300 hover:shadow-ocean">
              <CardContent className="p-6 text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-ocean-gradient p-3">
                  <Icon aria-hidden="true" className="h-6 w-6 text-white" />
                </div>
                <h3 className="mb-2 font-semibold">{title}</h3>
                {body}
              </CardContent>
            </Card>
          ))}
        </div>
        {showMap && <div className="mb-8"><Map /></div>}
        <div className="text-center">
          <Button asChild variant="reserve" size="lg">
            <Link to="/kontakt">Zadaj pytanie</Link>
          </Button>
        </div>
      </div>
    </div>
  </section>
);

export default Contact;
