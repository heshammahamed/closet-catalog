import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import type { Product } from "@/data/products";

const ProductCard = ({ product }: { product: Product }) => (
  <Link to={`/product/${product.id}`}>
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      className="group cursor-pointer"
    >
      <div className="aspect-[3/4] overflow-hidden rounded-sm bg-secondary">
        <img
          src={product.images[0]}
          alt={product.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="mt-3 space-y-1">
        <p className="text-xs text-muted-foreground uppercase tracking-wider">{product.brand}</p>
        <h3 className="text-sm font-medium text-foreground">{product.title}</h3>
        <p className="text-sm text-foreground font-semibold">${product.price}</p>
      </div>
    </motion.div>
  </Link>
);

export default ProductCard;
