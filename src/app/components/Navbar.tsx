import { Coffee, ShoppingBag, Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#2c1810]/95 backdrop-blur-sm shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Coffee className="w-8 h-8 text-[#d4a574]" />
            <span className="text-2xl text-[#f5f1e8] tracking-wide">Brew Haven</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#home" className="text-[#f5f1e8] hover:text-[#d4a574] transition-colors duration-300">Home</a>
            <a href="#shop" className="text-[#f5f1e8] hover:text-[#d4a574] transition-colors duration-300">Shop</a>
            <a href="#recipes" className="text-[#f5f1e8] hover:text-[#d4a574] transition-colors duration-300">Recipes</a>
            <a href="#about" className="text-[#f5f1e8] hover:text-[#d4a574] transition-colors duration-300">About</a>
            <a href="#contact" className="text-[#f5f1e8] hover:text-[#d4a574] transition-colors duration-300">Contact</a>
          </div>

          {/* Cart Icon */}
          <div className="hidden md:block">
            <button className="relative p-2 text-[#f5f1e8] hover:text-[#d4a574] transition-colors duration-300">
              <ShoppingBag className="w-6 h-6" />
              <span className="absolute -top-1 -right-1 bg-[#d4a574] text-[#2c1810] rounded-full w-5 h-5 flex items-center justify-center text-xs">
                2
              </span>
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-[#f5f1e8]"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col gap-3">
              <a href="#home" className="text-[#f5f1e8] hover:text-[#d4a574] transition-colors duration-300 py-2">Home</a>
              <a href="#shop" className="text-[#f5f1e8] hover:text-[#d4a574] transition-colors duration-300 py-2">Shop</a>
              <a href="#recipes" className="text-[#f5f1e8] hover:text-[#d4a574] transition-colors duration-300 py-2">Recipes</a>
              <a href="#about" className="text-[#f5f1e8] hover:text-[#d4a574] transition-colors duration-300 py-2">About</a>
              <a href="#contact" className="text-[#f5f1e8] hover:text-[#d4a574] transition-colors duration-300 py-2">Contact</a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}   
