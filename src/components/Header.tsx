import { Search, ShoppingCart, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useNavigate } from "react-router-dom";  // ← ADICIONE ESTA LINHA

const Header = () => {
  const navigate = useNavigate();  // ← ADICIONE ESTA LINHA

  const irParaLogin = () => {  // ← ADICIONE ESTA FUNÇÃO
    navigate('/login');
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-montserrat font-bold text-primary">
              Supermercado Steffenon
            </h1>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl mx-8">
            <div className="relative">
              <Input
                type="text"
                placeholder="O que você precisa?"
                className="w-full pl-4 pr-12 py-3 text-base border-2 border-muted rounded-lg focus:border-primary"
              />
              <Button
                size="sm"
                className="absolute right-1 top-1/2 transform -translate-y-1/2 bg-primary hover:bg-primary-dark"
              >
                <Search className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* User Actions */}
          <div className="flex items-center gap-4 flex-shrink-0">
            {/* SUBSTITUA ESTA PARTE: */}
            <Button 
              variant="ghost" 
              className="text-sm text-foreground hover:text-primary"
              onClick={irParaLogin}  // ← ADICIONE ESTA LINHA
            >
              <User className="h-4 w-4 mr-2" />
              Olá, faça seu login ou cadastre-se
            </Button>
            {/* ATÉ AQUI */}
            
            <Button variant="ghost" size="sm" className="relative">
              <ShoppingCart className="h-5 w-5 text-primary" />
              <span className="absolute -top-1 -right-1 bg-secondary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                0
              </span>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;