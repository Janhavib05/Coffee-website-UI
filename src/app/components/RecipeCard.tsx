import { Clock, ChefHat, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface RecipeCardProps {
  image: string;
  name: string;
  description: string;
  prepTime: string;
  difficulty: string;
}

export function RecipeCard({ image, name, description, prepTime, difficulty }: RecipeCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 group cursor-pointer"
    >
      <div className="relative h-64 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2c1810]/80 via-[#2c1810]/20 to-transparent"></div>

        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-2xl text-white mb-2">{name}</h3>
        </div>
      </div>

      <div className="p-6">
        <p className="text-[#5d4e37] mb-4">{description}</p>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-[#5d4e37]">
            <Clock className="w-4 h-4" />
            <span className="text-sm">{prepTime}</span>
          </div>

          <div className="flex items-center gap-2 text-[#5d4e37]">
            <ChefHat className="w-4 h-4" />
            <span className="text-sm">{difficulty}</span>
          </div>
        </div>

        <motion.button
          whileHover={{ x: 5 }}
          className="flex items-center gap-2 text-[#d4a574] group/btn"
        >
          View Recipe
          <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
        </motion.button>
      </div>
    </motion.div>
  );
}
