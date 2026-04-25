import { Coffee, Facebook, Instagram, Twitter, Mail, MapPin, Phone } from 'lucide-react';

export function Footer() {
  return (
    <footer id="contact" className="bg-[#2c1810] text-[#f5f1e8] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Coffee className="w-8 h-8 text-[#d4a574]" />
              <span className="text-2xl text-[#f5f1e8]">Brew Haven</span>
            </div>
            <p className="text-[#e8dcc8] mb-4">
              Your destination for premium coffee beans, brewing equipment, and expert recipes.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-[#3d2817] rounded-full flex items-center justify-center hover:bg-[#d4a574] transition-colors duration-300">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-[#3d2817] rounded-full flex items-center justify-center hover:bg-[#d4a574] transition-colors duration-300">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-[#3d2817] rounded-full flex items-center justify-center hover:bg-[#d4a574] transition-colors duration-300">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl text-[#f5f1e8] mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#home" className="text-[#e8dcc8] hover:text-[#d4a574] transition-colors">Home</a></li>
              <li><a href="#shop" className="text-[#e8dcc8] hover:text-[#d4a574] transition-colors">Shop</a></li>
              <li><a href="#recipes" className="text-[#e8dcc8] hover:text-[#d4a574] transition-colors">Recipes</a></li>
              <li><a href="#about" className="text-[#e8dcc8] hover:text-[#d4a574] transition-colors">About</a></li>
              <li><a href="#contact" className="text-[#e8dcc8] hover:text-[#d4a574] transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl text-[#f5f1e8] mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-[#e8dcc8]">
                <MapPin className="w-5 h-5 mt-1 flex-shrink-0" />
                <span>123 Coffee Street, Bean City, BC 12345</span>
              </li>
              <li className="flex items-center gap-2 text-[#e8dcc8]">
                <Phone className="w-5 h-5" />
                <span>(555) 123-4567</span>
              </li>
              <li className="flex items-center gap-2 text-[#e8dcc8]">
                <Mail className="w-5 h-5" />
                <span>hello@brewhaven.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-xl text-[#f5f1e8] mb-4">Newsletter</h3>
            <p className="text-[#e8dcc8] mb-4">
              Subscribe to get special offers, free recipes, and brewing tips.
            </p>
            <div className="flex flex-col gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="px-4 py-2 rounded-lg bg-[#3d2817] text-[#f5f1e8] placeholder-[#e8dcc8]/60 focus:outline-none focus:ring-2 focus:ring-[#d4a574]"
              />
              <button className="px-4 py-2 bg-[#d4a574] text-[#2c1810] rounded-lg hover:bg-[#c49563] transition-colors duration-300">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#3d2817]">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[#e8dcc8] text-sm">
              © 2026 Brew Haven. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-[#e8dcc8] hover:text-[#d4a574] transition-colors text-sm">Privacy Policy</a>
              <a href="#" className="text-[#e8dcc8] hover:text-[#d4a574] transition-colors text-sm">Terms of Service</a>
              <a href="#" className="text-[#e8dcc8] hover:text-[#d4a574] transition-colors text-sm">Shipping Info</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
