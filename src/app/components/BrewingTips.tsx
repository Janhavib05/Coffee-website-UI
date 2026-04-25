import { Droplet, Thermometer, Timer, Scale } from 'lucide-react';
import { motion } from 'motion/react';

export function BrewingTips() {
  const tips = [
    {
      icon: Scale,
      title: 'Perfect Ratio',
      description: 'Use 1:16 ratio - 1 gram of coffee to 16 grams of water for optimal extraction'
    },
    {
      icon: Thermometer,
      title: 'Water Temperature',
      description: 'Brew between 195°F - 205°F (90°C - 96°C) for best flavor extraction'
    },
    {
      icon: Timer,
      title: 'Brewing Time',
      description: 'Extract for 3-4 minutes for French press, 2-3 minutes for pour-over'
    },
    {
      icon: Droplet,
      title: 'Water Quality',
      description: 'Use filtered water with balanced minerals for clean, crisp coffee taste'
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-[#2c1810] to-[#3d2817]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl text-[#f5f1e8] mb-4">Brewing Tips for Beginners</h2>
          <p className="text-lg text-[#e8dcc8] max-w-2xl mx-auto">
            Master the fundamentals of coffee brewing with these essential tips
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {tips.map((tip, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-[#f5f1e8]/10 backdrop-blur-sm rounded-2xl p-6 border border-[#d4a574]/20 hover:border-[#d4a574]/60 transition-colors duration-300"
            >
              <div className="w-14 h-14 bg-[#d4a574] rounded-full flex items-center justify-center mb-4">
                <tip.icon className="w-7 h-7 text-[#2c1810]" />
              </div>

              <h3 className="text-xl text-[#f5f1e8] mb-3">{tip.title}</h3>
              <p className="text-[#e8dcc8]">{tip.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 bg-[#f5f1e8]/10 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-[#d4a574]/20">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl text-[#f5f1e8] mb-4">New to Coffee Brewing?</h3>
              <p className="text-[#e8dcc8] mb-6">
                Join our community and receive expert tips, brewing guides, and exclusive recipes delivered to your inbox every week.
              </p>
              <div className="flex gap-3">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-full bg-white text-[#2c1810] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#d4a574]"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 bg-[#d4a574] text-[#2c1810] rounded-full hover:bg-[#c49563] transition-colors duration-300"
                >
                  Subscribe
                </motion.button>
              </div>
            </div>

            <div className="hidden md:block">
              <img
                src="https://images.unsplash.com/photo-1748895177768-b4a54b9c2954?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxjb2ZmZWUlMjBicmV3aW5nJTIwZXF1aXBtZW50fGVufDF8fHx8MTc3NTU0MzMyOHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Brewing equipment"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
