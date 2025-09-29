import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import ProductCard from "./ProductCard";
import wineImage from "@/assets/product-wine.jpg";
import meatImage from "@/assets/product-meat.jpg";

interface ProductShelfProps {
  title: string;
  products?: Array<{
    id: number;
    image: string;
    name: string;
    price: number;
    unit: string;
    originalPrice?: number;
    discount?: number;
  }>;
}

const ProductShelf = ({ title, products: customProducts }: ProductShelfProps) => {
  const [scrollPosition, setScrollPosition] = useState(0);

  // Default products if none provided
  const defaultProducts = [
    {
      id: 1,
      image: wineImage,
      name: "Vinho Tinto Premium Reserva Especial 750ml",
      price: 89.99,
      unit: "un",
      originalPrice: 119.99,
      discount: 25
    },
    {
      id: 2,
      image: meatImage,
      name: "Alcatra Bovina Premium Kg",
      price: 45.90,
      unit: "kg"
    },
    {
      id: 3,
      image: wineImage,
      name: "Vinho Branco Seco 750ml",
      price: 62.50,
      unit: "un",
      originalPrice: 75.90,
      discount: 18
    },
    {
      id: 4,
      image: meatImage,
      name: "Picanha Especial Kg",
      price: 79.90,
      unit: "kg"
    },
    {
      id: 5,
      image: wineImage,
      name: "Espumante Rosé 750ml",
      price: 95.90,
      unit: "un"
    },
    {
      id: 6,
      image: meatImage,
      name: "Filé Mignon Premium Kg",
      price: 89.90,
      unit: "kg"
    }
  ];

  const products = customProducts || defaultProducts;

  const scrollLeft = () => {
    const newPosition = Math.max(scrollPosition - 300, 0);
    setScrollPosition(newPosition);
    const container = document.getElementById(`shelf-${title}`);
    if (container) {
      container.scrollTo({ left: newPosition, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    const container = document.getElementById(`shelf-${title}`);
    if (container) {
      const maxScroll = container.scrollWidth - container.clientWidth;
      const newPosition = Math.min(scrollPosition + 300, maxScroll);
      setScrollPosition(newPosition);
      container.scrollTo({ left: newPosition, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-8 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-montserrat font-bold text-foreground">
            {title}
          </h2>
          
          {/* Navigation Arrows */}
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={scrollLeft}
              className="rounded-full w-10 h-10 p-0 border-primary text-primary hover:bg-primary hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={scrollRight}
              className="rounded-full w-10 h-10 p-0 border-primary text-primary hover:bg-primary hover:text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Products Carousel */}
        <div className="relative">
          <div
            id={`shelf-${title}`}
            className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {products.map((product) => (
              <div key={product.id} className="flex-shrink-0 w-72">
                <ProductCard
                  image={product.image}
                  name={product.name}
                  price={product.price}
                  unit={product.unit}
                  originalPrice={product.originalPrice}
                  discount={product.discount}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductShelf;