import { Star, Quote } from 'lucide-react';
import { motion } from 'motion/react';

export function Testimonials() {
  const testimonials = [
    {
      name: 'Priya Sharma',
      role: 'Coffee Enthusiast',
      content: 'The Ethiopian Yirgacheffe from Brew Haven is absolutely incredible! The floral notes and bright acidity make it my go-to morning coffee. Their brewing tips helped me perfect my pour-over technique.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1600430665436-d4ff685937eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3b21hbiUyMHBvcnRyYWl0JTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc3NTk4NjY3N3ww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      name: 'Arjun Patel',
      role: 'Home Barista',
      content: 'I purchased the French press set and burr grinder combo, and I couldn\'t be happier. The quality is outstanding, and the recipe guides are incredibly helpful for someone just starting their coffee journey.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1649433658557-54cf58577c68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBtYW4lMjBwb3J0cmFpdCUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NzU5ODY2Nzh8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      name: 'Ananya Reddy',
      role: 'Coffee Shop Owner',
      content: 'As a professional, I appreciate the attention to detail in their product selection. The Colombian Supreme has become a bestseller in my café. Brew Haven\'s customer service is exceptional!',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1544264796-acfb69e05b37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxpbmRpYW4lMjB3b21hbiUyMHBvcnRyYWl0JTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc3NTk4NjY3N3ww&ixlib=rb-4.1.0&q=80&w=1080'
    }
  ];

  return (
    <section className="py-20 bg-[#e8dcc8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl text-[#2c1810] mb-4">What Our Customers Say</h2>
          <p className="text-lg text-[#5d4e37] max-w-2xl mx-auto">
            Join thousands of satisfied coffee lovers who trust Brew Haven
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 relative"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-[#d4a574]/20" />

              <div className="flex items-center gap-4 mb-6">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-[#d4a574]"
                />
                <div>
                  <h4 className="text-lg text-[#2c1810]">{testimonial.name}</h4>
                  <p className="text-sm text-[#5d4e37]">{testimonial.role}</p>
                </div>
              </div>

              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-[#d4a574] fill-[#d4a574]" />
                ))}
              </div>

              <p className="text-[#5d4e37] leading-relaxed">
                "{testimonial.content}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
