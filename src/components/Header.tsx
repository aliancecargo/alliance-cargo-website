import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center cursor-pointer">
          <Link to="/" onClick={scrollToTop}>
            <img 
              src="/Images/Alliancecargo.png" 
              alt="Alliance Cargo Logo" 
              className="h-16 w-auto px-2 hover:opacity-80 transition-opacity"
            />
          </Link>
        </div>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <Link 
            to="/" 
            onClick={scrollToTop}
            className="text-gray-700 hover:transition-colors font-medium" 
            onMouseEnter={(e) => e.currentTarget.style.color = '#000080'} 
            onMouseLeave={(e) => e.currentTarget.style.color = '#374151'}
          >
            Home
          </Link>
          <a 
            href="/#services" 
            className="text-gray-700 hover:transition-colors font-medium" 
            onMouseEnter={(e) => e.currentTarget.style.color = '#000080'} 
            onMouseLeave={(e) => e.currentTarget.style.color = '#374151'}
          >
            Services
          </a>
          <a 
            href="/#clients" 
            className="text-gray-700 hover:transition-colors font-medium" 
            onMouseEnter={(e) => e.currentTarget.style.color = '#000080'} 
            onMouseLeave={(e) => e.currentTarget.style.color = '#374151'}
          >
            Clients
          </a>
          <a 
            href="/#about" 
            className="text-gray-700 hover:transition-colors font-medium" 
            onMouseEnter={(e) => e.currentTarget.style.color = '#000080'} 
            onMouseLeave={(e) => e.currentTarget.style.color = '#374151'}
          >
            About
          </a>
          <a 
            href="/#contact" 
            className="text-gray-700 hover:transition-colors font-medium" 
            onMouseEnter={(e) => e.currentTarget.style.color = '#000080'} 
            onMouseLeave={(e) => e.currentTarget.style.color = '#374151'}
          >
            Contact
          </a>
          <Link to="/quote">
            <Button 
              className="text-white font-semibold px-6 py-2 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300" 
              style={{background: 'linear-gradient(to right, #000080, #1a1a80)'}} 
              onMouseEnter={(e) => (e.target as HTMLElement).style.background = 'linear-gradient(to right, #1a1a80, #333399)'} 
              onMouseLeave={(e) => (e.target as HTMLElement).style.background = 'linear-gradient(to right, #000080, #1a1a80)'}
            >
              Get Quote
            </Button>
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle mobile menu"
        >
          {isMobileMenuOpen ? (
            <X className="w-6 h-6 text-gray-700" />
          ) : (
            <Menu className="w-6 h-6 text-gray-700" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-lg">
          <nav className="container mx-auto px-6 py-4 space-y-4">
            <Link 
              to="/" 
              onClick={() => { scrollToTop(); setIsMobileMenuOpen(false); }}
              className="block text-gray-700 hover:text-blue-800 font-medium py-2 px-4 rounded-lg hover:bg-blue-50 transition-colors"
            >
              Home
            </Link>
            <a 
              href="/#services" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="block text-gray-700 hover:text-blue-800 font-medium py-2 px-4 rounded-lg hover:bg-blue-50 transition-colors"
            >
              Services
            </a>
            <a 
              href="/#clients" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="block text-gray-700 hover:text-blue-800 font-medium py-2 px-4 rounded-lg hover:bg-blue-50 transition-colors"
            >
              Clients
            </a>
            <a 
              href="/#about" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="block text-gray-700 hover:text-blue-800 font-medium py-2 px-4 rounded-lg hover:bg-blue-50 transition-colors"
            >
              About
            </a>
            <a 
              href="/#contact" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="block text-gray-700 hover:text-blue-800 font-medium py-2 px-4 rounded-lg hover:bg-blue-50 transition-colors"
            >
              Contact
            </a>
            <div className="pt-4 border-t border-gray-200">
              <Link to="/quote" onClick={() => setIsMobileMenuOpen(false)}>
                <Button 
                  className="w-full text-white font-semibold py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300" 
                  style={{background: 'linear-gradient(to right, #000080, #1a1a80)'}}
                >
                  Get Quote
                </Button>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
