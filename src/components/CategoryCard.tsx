import { Link } from "react-router-dom";
import { motion } from "framer-motion";

interface CategoryCardProps {
  slug: string;
  label: string;
  description: string;
  image: string;
}

const CategoryCard = ({ slug, label, description, image }: CategoryCardProps) => (
  <Link to={`/category/${slug}`}>
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group relative overflow-hidden rounded-sm aspect-[3/4] cursor-pointer"
    >
      <img
        src={image}
        alt={label}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/10 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <h3 className="font-display text-2xl font-semibold text-primary-foreground">{label}</h3>
        <p className="text-sm text-primary-foreground/70 mt-1">{description}</p>
      </div>
    </motion.div>
  </Link>
);

export default CategoryCard;
