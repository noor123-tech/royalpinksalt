import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import ProductDetailDialog from '@/components/ProductDetailDialog';
import { products, Product } from '@/data/products';
import heroImage from '@/assets/hero-mountains.jpg';
import { Sparkles, Shield, Heart, Leaf } from 'lucide-react';
import { useState } from 'react';
import logo from '../assets/logo.png';
const Index = () => {
  const featuredProducts = products.filter(p => p.featured);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleViewDetails = (product: Product) => {
    setSelectedProduct(product);
    setDialogOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <ProductDetailDialog 
        product={selectedProduct} 
        open={dialogOpen} 
        onOpenChange={setDialogOpen} 
      />
      
      {/* Hero Section */}
      <section 
        className="relative min-h-[600px] flex items-center justify-center bg-gradient-hero bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})`, backgroundBlendMode: 'overlay' }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-primary/30 to-secondary/60"></div>
        <div className="relative z-10 container mx-auto px-4 text-center text-secondary-foreground">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in tracking-tight">
            PREMIUM
            <br />
            <span className="text-primary">HIMALAYAN</span>
            <br />
            ROCK SALT PRODUCTS
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
            Bringing Nature's Tranquility Into Your Home
          </p>
          <Link to="/products/all">
            <Button size="lg" variant="hero" className="text-lg px-8 py-6">
              LET'S SHOP
            </Button>
          </Link>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-secondary text-secondary-foreground py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Bringing Nature's Tranquility Into Your Home
            </h2>
            <p className="text-lg leading-relaxed opacity-90">
              At Royal Himalayan, we are dedicated to bringing the natural healing properties of authentic 
              Himalayan salt into your daily life. Each of our products is carefully sourced from the pristine 
              mountains of the Himalayas, where salt deposits have been forming naturally for millions of years. 
              From air-purifying lamps to rejuvenating bath salts, we offer premium quality products that enhance 
              your wellness and bring nature's tranquility into your home.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-gradient-section">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">
            Our Latest Products
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} onViewDetails={handleViewDetails} />
            ))}
          </div>
          <div className="text-center">
            <Link to="/products/all">
              <Button variant="hero" size="lg">
                VIEW ALL PRODUCTS
              </Button>
            </Link>
          </div>
        </div>
      </section>
{/* here logo section */}
 <section className="flex flex-col items-center justify-center py-5 bg-secondary text-secondary-foreground">
      <div className="text-center">
        <img
          src={logo}
          alt="Royal Himalayan Logo"
          className="w-40 h-40 md:w-56 md:h-56 object-contain rounded-full border border-white/20 shadow-lg hover:scale-105 transition-transform duration-300"
        />
        <h2 className="text-2xl md:text-3xl font-bold mt-6 tracking-wide">
          Royal Himalayan
        </h2>
        <p className="text-sm md:text-base opacity-80 mt-2">
        🌿 Natural & Premium • Purely Crafted 
        </p>
      </div>
    </section>

<div>
  
</div>
      {/* Benefits Section */}
      <section className="bg-secondary text-secondary-foreground py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            <div className="text-center">
              <Sparkles className="h-12 w-12 mx-auto mb-4 text-primary" />
              <h3 className="font-bold text-xl mb-2">Air Purification</h3>
              <p className="opacity-90">Natural ionization for cleaner air</p>
            </div>
            <div className="text-center">
              <Shield className="h-12 w-12 mx-auto mb-4 text-primary" />
              <h3 className="font-bold text-xl mb-2">100% Pure</h3>
              <p className="opacity-90">Authentic Himalayan salt</p>
            </div>
            <div className="text-center">
              <Heart className="h-12 w-12 mx-auto mb-4 text-primary" />
              <h3 className="font-bold text-xl mb-2">Health Benefits</h3>
              <p className="opacity-90">84 essential minerals</p>
            </div>
            <div className="text-center">
              <Leaf className="h-12 w-12 mx-auto mb-4 text-primary" />
              <h3 className="font-bold text-xl mb-2">Organic</h3>
              <p className="opacity-90">All natural & vegan</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-6 text-secondary">
            Experience Natural Wellness
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-secondary/90">
            Transform your space with the healing properties of Himalayan salt
          </p>
          <Link to="/products/all">
            <Button size="lg" variant="hero" className="text-lg px-8 py-6">
              LET'S SHOP
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
