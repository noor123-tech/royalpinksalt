import { useParams } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import ProductDetailDialog from '@/components/ProductDetailDialog';
import { products, Product } from '@/data/products';
import { useState } from 'react';

const ProductListing = () => {
  const { category } = useParams<{ category: string }>();
  const filteredProducts = category === 'all' ? products : products.filter(p => p.category === category);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleViewDetails = (product: Product) => {
    setSelectedProduct(product);
    setDialogOpen(true);
  };
  
  const categoryTitles: Record<string, string> = {
    'all': 'All Products',
    'lamps': 'Rock Salt Lamps',
    'bath-body': 'Bath & Body Salts',
    'cooking': 'Cooking Salts',
    'jewelry': 'Rock Salt Jewelry',
    'decor': 'Salt Decor'
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-section">
      <Navigation />
      <ProductDetailDialog 
        product={selectedProduct} 
        open={dialogOpen} 
        onOpenChange={setDialogOpen} 
      />
      
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
          {categoryTitles[category || 'lamps']}
        </h1>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Discover our collection of premium Himalayan salt products. Each item is carefully 
          crafted to bring natural wellness and beauty into your life.
        </p>
        
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} onViewDetails={handleViewDetails} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-xl text-muted-foreground">No products found in this category.</p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default ProductListing;
