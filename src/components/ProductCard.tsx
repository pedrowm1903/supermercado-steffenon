import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface ProductCardProps {
  image: string;
  name: string;
  price: number;
  unit: string;
  originalPrice?: number;
  discount?: number;
}

const ProductCard = ({ image, name, price, unit, originalPrice, discount }: ProductCardProps) => {
  return (
    <Card className="group relative overflow-hidden hover:shadow-lg transition-all duration-300 border-0 shadow-card">
      <CardContent className="p-4">
        {/* Discount Badge */}
        {discount && (
          <div className="absolute top-2 left-2 bg-secondary text-white px-2 py-1 rounded text-sm font-semibold z-10">
            -{discount}%
          </div>
        )}

        {/* Product Image */}
        <div className="relative mb-4 overflow-hidden rounded-lg">
          <img
            src={image}
            alt={name}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* Product Info */}
        <div className="space-y-2">
          <h3 className="text-sm font-medium text-foreground line-clamp-2 min-h-[2.5rem]">
            {name}
          </h3>
          
          {/* Price */}
          <div className="space-y-1">
            {originalPrice && (
              <div className="text-sm text-muted-foreground line-through">
                R$ {originalPrice.toFixed(2)}
              </div>
            )}
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-bold text-primary">
                R$ {price.toFixed(2)}
              </span>
              <span className="text-sm text-muted-foreground">
                /{unit}
              </span>
            </div>
          </div>

          {/* Add to Cart Button */}
          <Button 
            size="sm" 
            className="w-full bg-primary hover:bg-primary-dark text-white mt-3 group-hover:bg-secondary-dark transition-colors"
          >
            <Plus className="h-4 w-4 mr-2" />
            Adicionar ao Carrinho
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProductCard;