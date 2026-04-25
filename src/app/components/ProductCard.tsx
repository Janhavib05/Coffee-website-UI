import { ShoppingCart, Star } from 'lucide-react';
import { motion } from 'motion/react';

interface ProductCardProps {
  image: string;
  name: string;
  description: string;
  price: string;
  rating: number;
}

export function ProductCard({ image, name, description, price, rating }: ProductCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="bg-[#f5f1e8] rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 group"
    >
      <div className="relative h-64 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2c1810]/60 to-transparent"></div>
      </div>

      <div className="p-6">
        <div className="flex items-center gap-1 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${i < rating ? 'text-[#d4a574] fill-[#d4a574]' : 'text-gray-300'}`}
            />
          ))}
          <span className="text-sm text-[#5d4e37] ml-2">({rating}.0)</span>
        </div>

        <h3 className="text-xl text-[#2c1810] mb-2">{name}</h3>
        <p className="text-[#5d4e37] text-sm mb-4 line-clamp-2">{description}</p>

        <div className="flex items-center justify-between">
          <span className="text-2xl text-[#2c1810]">₹{price}</span>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="flex items-center gap-2 px-4 py-2 bg-[#2c1810] text-[#f5f1e8] rounded-full hover:bg-[#3d2817] transition-colors duration-300"
          >
            <ShoppingCart className="w-4 h-4" />
            Add
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
