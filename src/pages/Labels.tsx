import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import labelCoarseGrain from '@/assets/label-coarse-grain.png';
import labelGrinder1 from '@/assets/label-grinder-1.png';
import labelSalt2 from '@/assets/label-salt-2.png';
import labelGrinder3 from '@/assets/label-grinder-3.png';
import labelGrinder4 from '@/assets/label-grinder-4.png';
import labelSalt5 from '@/assets/label-salt-5.png';
import labelSalt6 from '@/assets/label-salt-6.png';
import labelGrinder7 from '@/assets/label-grinder-7.png';
import labelGrinder8 from '@/assets/label-grinder-8.png';
import labelGrinder9 from '@/assets/label-grinder-9.png';
import labelGrinder10 from '@/assets/label-grinder-10.png';

const Labels = () => {
  // Label data array
  const labels = [
    {
      id: 1,
      name: 'Coarse Grain Label',
      image: labelCoarseGrain,
      description: 'Royal Himalayan Pink Salt - Coarse Grain'
    },
    {
      id: 2,
      name: 'Himalayan Pink Salt',
      image: labelGrinder1,
      description: 'Herbion Naturals - Coarse Grain with Floral Design'
    },
    {
      id: 3,
      name: 'Pink Salt Coarse Grain',
      image: labelSalt2,
      description: 'Himalayan Pink Salt - Crystal Design with Bokeh Background'
    },
    {
      id: 4,
      name: 'Pink Salt Premium',
      image: labelGrinder3,
      description: 'Herbion Naturals - Floral Stem Design'
    },
    {
      id: 5,
      name: 'Salt Art Deco',
      image: labelGrinder4,
      description: 'Himalayan Pink Salt - Mountain Design with Art Deco Frame'
    },
    {
      id: 6,
      name: 'Pink Salt Mountain Design',
      image: labelSalt5,
      description: 'Himalayan Pink Salt - Coarse Grain with Mountain Illustration'
    },
    {
      id: 7,
      name: 'Pink Salt Elegant',
      image: labelSalt6,
      description: 'Himalayan Pink Salt - Clean Mountain Design'
    },
    {
      id: 8,
      name: 'Salt Wave Pattern',
      image: labelGrinder7,
      description: 'Pink Salt - Modern Wave Design'
    },
    {
      id: 9,
      name: 'Salt Dark Premium',
      image: labelGrinder8,
      description: 'Himalayan Pink Salt - Premium Dark Background with Gold Mountains'
    },
    {
      id: 10,
      name: 'Salt Mountain Badge',
      image: labelGrinder9,
      description: 'Pink Salt - Mountain Peak Design with Badge'
    },
    {
      id: 11,
      name: 'Salt Botanical',
      image: labelGrinder10,
      description: 'Himalayan Pink Salt - Botanical Leaf Design'
    }
  ];

  const handleDownload = (imageSrc: string, filename: string) => {
    const link = document.createElement('a');
    link.href = imageSrc;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navigation />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-primary py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Product Labels</h1>
            <p className="text-xl text-foreground/90 max-w-2xl mx-auto">
              Download our official product labels and packaging designs
            </p>
          </div>
        </section>

        {/* Labels Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="mb-8">
              <p className="text-muted-foreground text-center max-w-2xl mx-auto">
                Click on any label to view it in full size, or use the download button to save it to your device.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {labels.map((label) => (
                <div key={label.id} className="bg-card border border-border rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                  <div className="aspect-square bg-secondary/20 flex items-center justify-center p-4">
                    <img
                      src={label.image}
                      alt={label.name}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold mb-2 text-card-foreground">{label.name}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{label.description}</p>
                    <Button
                      onClick={() => handleDownload(label.image, `${label.name.replace(/\s+/g, '-').toLowerCase()}.png`)}
                      className="w-full"
                      variant="outline"
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Info Section */}
        <section className="py-16 bg-secondary/20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-2xl font-bold mb-4 text-foreground">Usage Guidelines</h2>
              <p className="text-muted-foreground mb-6">
                These labels are provided for authorized retailers and distributors of Royal Himalayan products. 
                Please ensure proper usage according to our brand guidelines.
              </p>
              <p className="text-sm text-muted-foreground">
                For custom label requests or bulk orders, please <a href="/contact" className="text-primary hover:underline">contact us</a>.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Labels;
