import { ArrowRight, Coffee } from 'lucide-react';
import { motion } from 'motion/react';

export function Hero() {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1442550528053-c431ecb55509?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxjb2ZmZWUlMjBiZWFucyUyMHJvYXN0ZWR8ZW58MXx8fHwxNzc1NTQzMzI3fDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Coffee beans"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#2c1810]/90 to-[#3d2817]/80"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Coffee className="w-16 h-16 text-[#d4a574] mx-auto mb-6" />
          <h1 className="text-5xl md:text-7xl text-[#f5f1e8] mb-6 tracking-tight">
            Awaken Your Senses
          </h1>
          <p className="text-xl md:text-2xl text-[#e8dcc8] mb-8 max-w-2xl mx-auto">
            Discover premium coffee beans, brewing equipment, and recipes to perfect your daily brew
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              href="#shop"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#d4a574] text-[#2c1810] rounded-full hover:bg-[#c49563] transition-colors duration-300 shadow-lg"
            >
              Shop Now
              <ArrowRight className="w-5 h-5" />
            </motion.a>

            <motion.a
              href="#recipes"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-8 py-4 bg-transparent border-2 border-[#d4a574] text-[#f5f1e8] rounded-full hover:bg-[#d4a574] hover:text-[#2c1810] transition-all duration-300"
            >
              Explore Recipes
              <ArrowRight className="w-5 h-5" />
            </motion.a>
          </div>
        </motion.div>

        {/* Floating coffee beans animation */}
        <motion.div
          className="absolute top-20 left-10 opacity-30"
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <Coffee className="w-12 h-12 text-[#d4a574]" />
        </motion.div>

        <motion.div
          className="absolute bottom-20 right-10 opacity-30"
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 4, repeat: Infinity, delay: 1 }}
        >
          <Coffee className="w-12 h-12 text-[#d4a574]" />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-[#d4a574] rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-2 bg-[#d4a574] rounded-full"></div>
        </div>
      </motion.div>
    </section>
  );
}
