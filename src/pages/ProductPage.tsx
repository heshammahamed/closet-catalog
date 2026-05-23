import { useParams, Link } from "react-router-dom";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { products } from "@/data/products";

const STORE_ID = "atelier-demo-001";

const ProductPage = () => {
  const { id } = useParams<{ id: string }>();
  const product = products.find((p) => p.id === id);

  useEffect(() => {
    if (!product) return;

    const jsonLd = {
      "@context": "https://schema.org",
      "@type": "Product",
      store_id: STORE_ID,
      domain: window.location.hostname,
      product_url: window.location.href,
      product_id: product.id,
      title: product.title,
      brand: product.brand,
      price: product.price,
      currency: product.currency,
      category: product.category,
      colors: product.colors,
      available_sizes: product.available_sizes,
      material_text: product.material_text,
      description_text: product.description_text,
      size_chart_raw: product.size_chart_raw,
      images: product.images,
    };

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "product-jsonld";
    script.textContent = JSON.stringify(jsonLd);
    document.head.appendChild(script);
    
    const loaderScript = document.createElement("script");
    loaderScript.src = "http://localhost:3000/widget.js";
    loaderScript.id = "loader-script";

    loaderScript.setAttribute("data-store-id", "cmp8dgwtj0002zsucht8whfjz");
    loaderScript.setAttribute("data-public-key", "pk_live_119285e6bb7e9fd60b3fde501a05a33c");
    loaderScript.setAttribute("data-theme", "auto");
    loaderScript.setAttribute("data-hub-url", "http://localhost:3000");
    loaderScript.setAttribute("data-placement", "pdp");

    document.head.appendChild(loaderScript);

    return () => {
      const el = document.getElementById("product-jsonld");
      const load = document.getElementById("loader-script");
      if (el) el.remove();
      if (load) load.remove();

    };
  }, [product]);

  if (!product) {
    return <div className="min-h-screen bg-background"><Header /><div className="container py-24 text-center text-muted-foreground">Product not found.</div></div>;
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container py-10">
        <Link
          to={`/category/${product.category}`}
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" /> Back to {product.category}
        </Link>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="space-y-4 max-h-[60vh]"
            >
              {product.images.map((img, i) => (
                <div key={i} className="aspect-[3/4] rounded-xl overflow-hidden bg-secondary max-h-[60vh]">
                  <img src={img} alt={`${product.title} ${i + 1}`} className="w-full h-full object-contain rounded-xl" />
                </div>
              ))}
            </motion.div>
            <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-6"
          >
            <div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground">{product.brand}</p>
              <h1 className="font-display text-3xl font-bold text-foreground mt-1">{product.title}</h1>
              <p className="text-2xl font-semibold text-foreground mt-3">
                ${product.price} <span className="text-sm font-normal text-muted-foreground">{product.currency}</span>
              </p>
            </div>

            <p className="text-muted-foreground leading-relaxed">{product.description_text}</p>

            <div>
              <p className="text-sm font-medium text-foreground mb-2">Material</p>
              <p className="text-sm text-muted-foreground">{product.material_text}</p>
            </div>

            <div>
              <p className="text-sm font-medium text-foreground mb-2">Colors</p>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((c) => (
                  <span key={c} className="px-3 py-1 text-xs rounded-sm border border-border text-foreground">{c}</span>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-medium text-foreground mb-2">Sizes</p>
              <div className="flex flex-wrap gap-2">
                {product.available_sizes.map((s) => (
                  <span key={s} className="px-3 py-1 text-xs rounded-sm border border-border text-foreground hover:bg-secondary cursor-pointer transition-colors">{s}</span>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-medium text-foreground mb-2">Size Chart</p>
              <p className="text-xs text-muted-foreground">{product.size_chart_raw}</p>
            </div>

            <Button size="lg" className="w-full mt-4">Add to Bag</Button>
          </motion.div>
          </div>

          <div id="zmall-widget-root"></div>  {/* ← now below images with gap */}
        </div>

      </div>
    </div>
  );
};

export default ProductPage;
