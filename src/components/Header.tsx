import { Link } from "react-router-dom";
import { ShoppingBag } from "lucide-react";

const Header = () => (
  <header className="border-b border-border bg-background/80 backdrop-blur-sm sticky top-0 z-50">
    <div className="container flex items-center justify-between h-16">
      <Link to="/" className="font-display text-xl font-bold tracking-tight text-foreground">
        ATELIER
      </Link>
      <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
        <Link to="/category/shirts" className="hover:text-foreground transition-colors">Shirts</Link>
        <Link to="/category/pants" className="hover:text-foreground transition-colors">Pants</Link>
        <Link to="/category/jackets" className="hover:text-foreground transition-colors">Jackets</Link>
        <Link to="/category/dresses" className="hover:text-foreground transition-colors">Dresses</Link>
        <Link to="/category/shoes" className="hover:text-foreground transition-colors">Shoes</Link>
      </nav>
      <button className="relative text-foreground">
        <ShoppingBag className="w-5 h-5" />
      </button>
    </div>
  </header>
);

export default Header;
