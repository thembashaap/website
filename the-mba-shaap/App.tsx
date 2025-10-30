
import React, { useState } from 'react';
import { Product } from './types';
import { Icon } from './components/Icon';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { GradientSlideButton } from './components/GradientSlideButton';
import { MissionCard } from './components/MissionCard';
import { Footer } from './components/Footer';

const productsData: Product[] = [
  {
    id: 1,
    name: 'Squid Pickle',
    description: 'Authentic Kerala-style squid pickle with traditional spices',
    price: 599,
    category: 'pickles',
    image: 'https://raw.githubusercontent.com/thembashaap/assets/main/Squid%20Pickle.png',
    expandedContent: [
        { label: "Main Ingredient", value: "Fresh Squid" },
        { label: "Spice Level", value: "Medium-Hot" },
        { label: "Net Weight", value: "250g" },
        { label: "Origin", value: "Kerala, India" },
        { label: "Best Before", value: "6 Months" },
    ],
  },
  {
    id: 2,
    name: 'Prawns Pickle',
    description: 'Fresh prawns preserved in Kerala’s signature spice blend',
    price: 649,
    category: 'pickles',
    image: 'https://raw.githubusercontent.com/thembashaap/assets/main/Prawns%20Pickle.png',
     expandedContent: [
        { label: "Main Ingredient", value: "Tiger Prawns" },
        { label: "Spice Level", value: "Hot" },
        { label: "Net Weight", value: "250g" },
        { label: "Origin", value: "Kerala, India" },
        { label: "Best Before", value: "6 Months" },
    ],
  },
  {
    id: 3,
    name: 'Fish Pickle',
    description: 'Traditional dry fish pickle with aromatic Kerala spices',
    price: 549,
    category: 'pickles',
    image: 'https://raw.githubusercontent.com/thembashaap/assets/main/Fish%20Pickle.png',
     expandedContent: [
        { label: "Main Ingredient", value: "Dried Anchovies" },
        { label: "Spice Level", value: "Medium" },
        { label: "Net Weight", value: "200g" },
        { label: "Origin", value: "Kerala, India" },
        { label: "Best Before", value: "8 Months" },
    ],
  },
  {
    id: 4,
    name: 'Beef Pickle',
    description: 'Tender beef pickle with authentic Kerala flavors',
    price: 699,
    category: 'pickles',
    image: 'https://raw.githubusercontent.com/thembashaap/assets/main/Beef%20Pickle.png',
     expandedContent: [
        { label: "Main Ingredient", value: "Beef Tenderloin" },
        { label: "Spice Level", value: "Hot" },
        { label: "Net Weight", value: "300g" },
        { label: "Origin", value: "Kerala, India" },
        { label: "Best Before", value: "4 Months" },
    ],
  },
  {
    id: 5,
    name: 'Clams Pickle',
    description: 'Delicate clams pickle with traditional Kerala spice mix',
    price: 629,
    category: 'pickles',
    image: 'https://raw.githubusercontent.com/thembashaap/assets/main/Clams%20Pickle.png',
     expandedContent: [
        { label: "Main Ingredient", value: "Fresh Clams" },
        { label: "Spice Level", value: "Medium" },
        { label: "Net Weight", value: "250g" },
        { label: "Origin", value: "Kerala, India" },
        { label: "Best Before", value: "5 Months" },
    ],
  },
  {
    id: 6,
    name: 'Kerala Authentic Spice Mix Kombucha',
    description: "Fermented kombucha with Kerala's signature spice blend",
    price: 349,
    category: 'fermented-drinks',
    image: 'https://raw.githubusercontent.com/thembashaap/assets/main/Kerala%20Authentic%20Spice%20Mix%20Kombucha.png',
     expandedContent: [
        { label: "Main Ingredient", value: "Black Tea, Spices" },
        { label: "Type", value: "Kombucha" },
        { label: "Volume", value: "330ml" },
        { label: "Origin", value: "Kerala, India" },
        { label: "Notes", value: "Probiotic, Vegan" },
    ],
  },
  {
    id: 7,
    name: 'Mango Kombucha',
    description: 'Tropical mango-infused fermented kombucha',
    price: 329,
    category: 'fermented-drinks',
    image: 'https://raw.githubusercontent.com/thembashaap/assets/main/Mango%20Kombucha.png',
     expandedContent: [
        { label: "Main Ingredient", value: "Green Tea, Mango Puree" },
        { label: "Type", value: "Kombucha" },
        { label: "Volume", value: "330ml" },
        { label: "Origin", value: "Kerala, India" },
        { label: "Notes", value: "Probiotic, Gluten-Free" },
    ],
  },
  {
    id: 8,
    name: 'Ginger Kombucha',
    description: 'Warming ginger kombucha with probiotic benefits',
    price: 329,
    category: 'fermented-drinks',
    image: 'https://raw.githubusercontent.com/thembashaap/assets/main/Ginger%20Kombucha.png',
     expandedContent: [
        { label: "Main Ingredient", value: "Black Tea, Fresh Ginger" },
        { label: "Type", value: "Kombucha" },
        { label: "Volume", value: "330ml" },
        { label: "Origin", value: "Kerala, India" },
        { label: "Notes", value: "Aids Digestion" },
    ],
  },
  {
    id: 9,
    name: 'Pineapple Kombucha',
    description: 'Refreshing pineapple-infused fermented kombucha',
    price: 349,
    category: 'fermented-drinks',
    image: 'https://raw.githubusercontent.com/thembashaap/assets/main/Pineapple%20Kombucha.png',
     expandedContent: [
        { label: "Main Ingredient", value: "Green Tea, Pineapple" },
        { label: "Type", value: "Kombucha" },
        { label: "Volume", value: "330ml" },
        { label: "Origin", value: "Kerala, India" },
        { label: "Notes", value: "Rich in Vitamin C" },
    ],
  },
];

const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'pickles' | 'fermented-drinks'>('pickles');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filteredProducts = productsData.filter(p => p.category === activeCategory);

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      // Adjust for fixed header height
      const headerOffset = 120;
      const elementPosition = section.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="bg-light-bg min-h-screen">
      <Header />
      
      <main id="home" className="pt-32 pb-16">
        <div className="container mx-auto px-4">
            <div 
                className="relative bg-cover bg-left md:bg-center rounded-3xl overflow-hidden min-h-[60vh] p-8 md:p-16 flex items-start pt-12 md:pt-16" 
                style={{ backgroundImage: "url('https://raw.githubusercontent.com/thembashaap/assets/main/b.jpg')" }}
            >
                <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center w-full">
                    <div className="md:col-span-1 text-center md:text-left">
                        <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight text-dark-text">
                        Kerala's Toddy<br />
                        <span>Culture, Reimagined</span>
                        </h1>
                        <p className="text-dark-text/90 text-base lg:text-lg leading-relaxed mt-4 max-w-md mx-auto md:mx-0">
                            The first-ever brand celebrating the kallu shaap experience with innovation, authenticity, and pride.
                        </p>
                         <div className="mt-8">
                            <GradientSlideButton onClick={() => scrollToSection('collection')}>
                                Explore Collection
                            </GradientSlideButton>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </main>

      <section id="collection" className="py-16">
        <div className="container mx-auto text-center px-4">
          <div className="relative bg-cover bg-center rounded-3xl overflow-hidden p-6 md:p-8 mb-12" style={{ backgroundImage: "url('https://raw.githubusercontent.com/thembashaap/assets/main/card.jpg')" }}>
            <div className="absolute inset-0 bg-black/30 backdrop-blur-sm"></div>
            <div className="relative z-10">
                <h2 className="text-4xl font-serif font-bold mb-4 text-white" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.4)'}}>Our Collection</h2>
                <p className="text-white/90 mb-8 max-w-2xl mx-auto" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.4)'}}>
                    Authentic Kerala products celebrating tradition and innovation
                </p>
                <div className="flex justify-center space-x-4">
                    <button
                        onClick={() => setActiveCategory('pickles')}
                        className={`font-semibold px-6 py-3 rounded-2xl transition-all duration-300 shadow-md ${activeCategory === 'pickles' ? 'bg-white text-brand-green-dark scale-105' : 'bg-white/50 text-dark-text hover:bg-white/70'}`}
                        >
                        Pickles
                    </button>
                    <button
                        onClick={() => setActiveCategory('fermented-drinks')}
                        className={`font-semibold px-6 py-3 rounded-2xl transition-all duration-300 shadow-md ${activeCategory === 'fermented-drinks' ? 'bg-white text-brand-green-dark scale-105' : 'bg-white/50 text-dark-text hover:bg-white/70'}`}
                        >
                        Fermented Drinks
                    </button>
                </div>
            </div>
          </div>

          <h3 className="text-3xl font-serif font-bold text-brand-green mb-10 capitalize">
            {activeCategory.replace('-', ' ')}
          </h3>
          <div className="flex overflow-x-auto snap-x snap-mandatory py-4 md:flex-wrap md:justify-center gap-6 no-scrollbar">
            {filteredProducts.map((product) => (
                <ProductCard 
                  key={product.id}
                  product={product} 
                  onCardClick={() => setSelectedProduct(product)}
                />
            ))}
          </div>
        </div>
      </section>

      <section id="mission" className="py-16">
        <div className="container mx-auto text-center px-4">
          <h2 className="text-4xl font-serif font-bold mb-4">Our Mission</h2>
          <p className="text-gray-600 mb-12 max-w-3xl mx-auto">
            The MBA Shaap is the first-ever brand dedicated to Kerala's iconic toddy culture. We're on a mission to take the traditional "kallu shaap" experience beyond its stereotypes and into the modern era — with
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <MissionCard title="Authentic" description="Honoring Kerala's true toddy heritage and traditions" />
            <MissionCard title="Innovative" description="Bringing traditional culture into the modern era" />
            <MissionCard title="Proud" description="Celebrating what makes our culture extraordinary" />
          </div>
        </div>
      </section>
      
      <Footer />

      {selectedProduct && (
        <ProductModal 
          product={selectedProduct} 
          onClose={() => setSelectedProduct(null)} 
        />
      )}
    </div>
  );
};

const Header = () => {
    const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
       // Adjust for fixed header height
      const headerOffset = 120;
      const elementPosition = section.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-20 p-4">
      <div className="container mx-auto px-6 py-2 flex justify-between items-center bg-white/60 backdrop-blur-md shadow-md rounded-full">
        <div className="cursor-pointer flex items-center gap-3" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <img src="https://raw.githubusercontent.com/thembashaap/assets/main/logo.png" alt="The MBA Shaap Logo" className="h-16 hidden sm:block" />
          <span className="text-2xl font-bold font-serif text-brand-green sm:block">The MBA Shaap</span>
        </div>
        <nav className="hidden md:flex items-center space-x-8">
          <button onClick={() => scrollToSection('collection')} className="text-gray-700 hover:text-brand-green transition-colors font-semibold">Collection</button>
          <button onClick={() => scrollToSection('mission')} className="text-gray-700 hover:text-brand-green transition-colors font-semibold">Our Mission</button>
        </nav>
        <div className="flex items-center space-x-4">
            <a href="https://www.instagram.com/the.mba.shaap?igsh=MWY3YmY4bGY3OWNuMQ==" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-gray-700 hover:text-brand-green transition-colors">
                <Icon name="instagram" className="w-6 h-6" />
            </a>
            <a href="https://wa.me/918943031814" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="text-gray-700 hover:text-brand-green transition-colors">
                <Icon name="whatsapp" className="w-6 h-6" />
            </a>
            <a href="mailto:thembashaap@gmail.com" aria-label="Email" className="text-gray-700 hover:text-brand-green transition-colors">
                <Icon name="mail" className="w-6 h-6" />
            </a>
        </div>
      </div>
    </header>
  );
};

export default App;
