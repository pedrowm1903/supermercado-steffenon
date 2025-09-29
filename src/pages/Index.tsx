import Header from "@/components/Header";
import Navigation from "@/components/Navigation";
import HeroCarousel from "@/components/HeroCarousel";
import CategoryQuickAccess from "@/components/CategoryQuickAccess";
import ProductShelf from "@/components/ProductShelf";
import MarketingBanners from "@/components/MarketingBanners";
import RecipeSection from "@/components/RecipeSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background font-montserrat">
      {/* Header */}
      <Header />
      
      {/* Navigation */}
      <Navigation />

      {/* Hero Carousel */}
      <HeroCarousel />

      {/* Quick Category Access */}
      <CategoryQuickAccess />

      {/* Product Shelves */}
      <ProductShelf title="Produtos mais vendidos" />
      <ProductShelf title="Seleção de Vinhos" />

      {/* Marketing Banners */}
      <MarketingBanners />

      {/* Recipes Section */}
      <RecipeSection />

      {/* Another Product Shelf */}
      <ProductShelf title="Ofertas da Semana" />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Index;