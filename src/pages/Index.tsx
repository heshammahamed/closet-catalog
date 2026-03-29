import { motion } from "framer-motion";
import Header from "@/components/Header";
import CategoryCard from "@/components/CategoryCard";
import { categories } from "@/data/products";

const Index = () => (
  <div className="min-h-screen bg-background">
    <Header />

    {/* Hero */}
    <section className="container py-16 md:py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl"
      >
        <h1 className="font-display text-4xl md:text-6xl font-bold text-foreground leading-tight">
          Curated
          <br />
          essentials.
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-md">
          Timeless pieces from the world's finest brands, selected for quality and lasting style.
        </p>
      </motion.div>
    </section>

    {/* Categories Grid */}
    <section className="container pb-24">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((cat, i) => (
          <motion.div
            key={cat.slug}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
          >
            <CategoryCard {...cat} />
          </motion.div>
        ))}
      </div>
    </section>
  </div>
);

export default Index;
