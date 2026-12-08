import { Card, CardContent } from "@/components/ui/card";
import pricingData from "@/seo/pricing.json";
import PageContent from "@/seo/PageContent";
import seoRoutes from "@/seo/routes.json";
import Header from "@/components/Header";
import PageHero from "@/components/PageHero";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useScrollToTop } from "@/hooks/useScrollToTop";
import { Calendar } from "lucide-react";
import { Link } from "react-router-dom";
import heroBeach from "@/assets/hero-beach.jpg";

const Pricing = () => {
  useScrollToTop();
  


  return (
    <div className="min-h-screen bg-background">
      <Header />
      <PageHero 
        title={seoRoutes.find((route) => route.path === "/cennik")!.h1}
        description={seoRoutes.find((route) => route.path === "/cennik")!.paragraphs[0]}
        backgroundImage={heroBeach}
      />
      <main className="bg-background py-8 md:py-12">
        <div className="container mx-auto px-4">
          
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-primary text-center mb-2">Cennik domków na 2027 rok</h2>
            <p className="text-center text-muted-foreground mb-6">Zł za domek za dobę, maksymalnie 6 osób. Minimalny pobyt: 3 doby.</p>
            <div className="mb-6 text-center">
              <Button asChild size="lg">
                <Link to="/rezerwacja">Zarezerwuj teraz</Link>
              </Button>
            </div>
            <ul className="mb-12 grid grid-cols-1 gap-3 md:grid-cols-2" aria-label="Stawki za domek za dobę w 2027 roku">
              {pricingData.map((item) => (
                <li key={item.period}>
                  <Card className={`h-full shadow-soft ${item.popular ? "border-primary/40" : ""}`}>
                    <CardContent className="flex items-center justify-between gap-3 p-4 md:p-5">
                      <div className="flex items-center gap-3">
                        <div className="rounded-full bg-ocean-gradient p-2"><Calendar aria-hidden="true" className="h-5 w-5 text-white" /></div>
                        <div>
                          <h3 className="text-lg font-semibold text-foreground">{item.period}</h3>
                          <p className="text-sm text-muted-foreground">{item.season} · za domek za dobę, do 6 osób</p>
                        </div>
                      </div>
                      <span className="whitespace-nowrap text-xl font-bold tabular-nums text-primary">{item.price} zł</span>
                    </CardContent>
                  </Card>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <PageContent path="/cennik" />
      </main>
      <Footer />
    </div>
  );
};

export default Pricing;
