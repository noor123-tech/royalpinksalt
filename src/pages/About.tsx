import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Mountain, Heart, Leaf, Award } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navigation />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-primary py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">About Royal Himalayan</h1>
            <p className="text-xl text-foreground/90 max-w-3xl mx-auto">
              Bringing the natural healing power of the Himalayas to your home
            </p>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold mb-6 text-foreground">Our Story</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Royal Himalayan was founded with a simple mission: to share the ancient healing properties of Himalayan salt with the modern world. Our journey began in the foothills of the Himalayas, where we discovered the remarkable benefits of this natural wonder.
                </p>
                <p>
                  Each product in our collection is carefully sourced from the pristine Himalayan mountains, where salt deposits have been forming for over 250 million years. This ancient salt contains 84 natural minerals and trace elements that your body needs.
                </p>
                <p>
                  We work directly with ethical miners and local communities to ensure sustainable practices and fair trade. Every lamp, tile, and grain of salt represents our commitment to quality, authenticity, and environmental responsibility.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-16 bg-secondary/20">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-center text-foreground">Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mountain className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-bold mb-2 text-foreground">Authentic</h3>
                <p className="text-sm text-muted-foreground">100% pure Himalayan salt, directly sourced from the source</p>
              </div>
              
              <div className="text-center">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-bold mb-2 text-foreground">Ethical</h3>
                <p className="text-sm text-muted-foreground">Fair trade practices supporting local communities</p>
              </div>
              
              <div className="text-center">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Leaf className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-bold mb-2 text-foreground">Sustainable</h3>
                <p className="text-sm text-muted-foreground">Environmentally responsible mining and production</p>
              </div>
              
              <div className="text-center">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-bold mb-2 text-foreground">Quality</h3>
                <p className="text-sm text-muted-foreground">Rigorous testing and quality control standards</p>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold mb-6 text-foreground">Why Himalayan Salt?</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Himalayan pink salt is more than just beautiful—it's packed with health benefits that have been recognized for centuries:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Contains 84 essential minerals including calcium, magnesium, and potassium</li>
                  <li>Helps balance pH levels and improve hydration</li>
                  <li>Natural air purification through negative ion generation</li>
                  <li>Supports respiratory health and reduces allergens</li>
                  <li>Promotes better sleep and reduces stress</li>
                  <li>Enhances food flavor with natural, unprocessed seasoning</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
