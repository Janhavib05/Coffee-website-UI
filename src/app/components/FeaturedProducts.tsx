import { ProductCard } from './ProductCard';

export function FeaturedProducts() {
  const products = [
    {
      image: 'https://images.unsplash.com/photo-1672570050756-4f1953bde478?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBiZWFucyUyMHJvYXN0ZWR8ZW58MXx8fHwxNzc1NTQzMzI3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      name: 'Ethiopian Yirgacheffe',
      description: 'Bright, floral notes with hints of citrus and berry. Light to medium roast.',
      price: '1,575',
      rating: 5
    },
    {
      image: 'https://images.unsplash.com/photo-1681366463291-30f169d575a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxjb2ZmZWUlMjBiZWFucyUyMHJvYXN0ZWR8ZW58MXx8fHwxNzc1NTQzMzI3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      name: 'Colombian Supreme',
      description: 'Rich, balanced flavor with caramel sweetness and nutty undertones.',
      price: '1,410',
      rating: 5
    },
    {
      image: 'https://images.unsplash.com/photo-1763039043736-d283eeb34cfd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBicmV3aW5nJTIwZXF1aXBtZW50fGVufDF8fHx8MTc3NTU0MzMyOHww&ixlib=rb-4.1.0&q=80&w=1080',
      name: 'French Press Set',
      description: 'Premium glass French press with stainless steel frame. Brews 4 cups.',
      price: '2,905',
      rating: 4
    },
    {
      image: 'https://images.unsplash.com/photo-1759324426672-7bd857dff3da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxjb2ZmZWUlMjBicmV3aW5nJTIwZXF1aXBtZW50fGVufDF8fHx8MTc3NTU0MzMyOHww&ixlib=rb-4.1.0&q=80&w=1080',
      name: 'Pour Over Kit',
      description: 'Elegant ceramic dripper with glass carafe. Perfect for single-origin beans.',
      price: '3,570',
      rating: 5
    },
    {
      image: 'https://images.unsplash.com/photo-1748894851733-be6747a9c061?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxjb2ZmZWUlMjBicmV3aW5nJTIwZXF1aXBtZW50fGVufDF8fHx8MTc3NTU0MzMyOHww&ixlib=rb-4.1.0&q=80&w=1080',
      name: 'Burr Coffee Grinder',
      description: 'Precision grinding for consistent particle size. Adjustable grind settings.',
      price: '7,470',
      rating: 5
    },
    {
      image: 'https://images.unsplash.com/photo-1680169447061-9ebe67a8d676?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxjb2ZmZWUlMjBiZWFucyUyMHJvYXN0ZWR8ZW58MXx8fHwxNzc1NTQzMzI3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      name: 'Dark Roast Blend',
      description: 'Bold, smoky flavor with chocolate notes. Perfect for espresso.',
      price: '1,325',
      rating: 4
    }
  ];

  return (
    <section id="shop" className="py-20 bg-[#e8dcc8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl text-[#2c1810] mb-4">Featured Products</h2>
          <p className="text-lg text-[#5d4e37] max-w-2xl mx-auto">
            Premium coffee beans and brewing equipment handpicked for enthusiasts
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <ProductCard key={index} {...product} />
          ))}
        </div>
      </div>
    </section>
  );
}
