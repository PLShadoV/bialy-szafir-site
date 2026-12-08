import PageContent from "@/seo/PageContent";
import seoRoutes from "@/seo/routes.json";
import Header from "@/components/Header";
import PageHero from "@/components/PageHero";
import Footer from "@/components/Footer";
import Area from "@/components/Area";
import { useScrollToTop } from "@/hooks/useScrollToTop";
import heroCoastal from "@/assets/hero-coastal.jpg";

const Okolica = () => {
  useScrollToTop();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <PageHero
        title={seoRoutes.find((route) => route.path === "/okolica")!.h1}
        description={seoRoutes.find((route) => route.path === "/okolica")!.paragraphs[0]}
        backgroundImage={heroCoastal}
      />
      <main>
        <PageContent path="/okolica" />
        <Area address="ul. Sosnowa 19, 76-107 Rusinowo" imageBase="/media/okolica" />
      </main>
      <Footer />
    </div>
  );
};

export default Okolica;
