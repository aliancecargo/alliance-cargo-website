import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer style={{backgroundColor: '#000080'}} className="py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center mb-6">
              <Link to="/" onClick={scrollToTop}>
                <img 
                  src="/Images/Alliancecargo.png" 
                  alt="Alliance Cargo Logo" 
                  className="h-16 w-auto filter brightness-0 invert cursor-pointer hover:opacity-80 transition-opacity"
                />
              </Link>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Trusted by industry leaders worldwide. We deliver excellence through 
              innovative logistics solutions that connect businesses globally.
            </p>
          </div>
          <div>
            <h5 className="font-bold mb-6 text-white text-lg">Services</h5>
            <ul className="space-y-3 text-gray-300">
              <li className="hover:transition-colors cursor-pointer" onMouseEnter={(e) => e.currentTarget.style.color = '#4d4dff'} onMouseLeave={(e) => e.currentTarget.style.color = '#d1d5db'}>Road Freight</li>
              <li className="hover:transition-colors cursor-pointer" onMouseEnter={(e) => e.currentTarget.style.color = '#4d4dff'} onMouseLeave={(e) => e.currentTarget.style.color = '#d1d5db'}>Intermodal Dray</li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold mb-6 text-white text-lg">Company</h5>
            <ul className="space-y-3 text-gray-300">
              <li className="hover:transition-colors cursor-pointer" onMouseEnter={(e) => e.currentTarget.style.color = '#4d4dff'} onMouseLeave={(e) => e.currentTarget.style.color = '#d1d5db'}>About Us</li>
              <li className="hover:transition-colors cursor-pointer" onMouseEnter={(e) => e.currentTarget.style.color = '#4d4dff'} onMouseLeave={(e) => e.currentTarget.style.color = '#d1d5db'}>Our Clients</li>
              <li className="hover:transition-colors cursor-pointer" onMouseEnter={(e) => e.currentTarget.style.color = '#4d4dff'} onMouseLeave={(e) => e.currentTarget.style.color = '#d1d5db'}>Careers</li>
              <li className="hover:transition-colors cursor-pointer" onMouseEnter={(e) => e.currentTarget.style.color = '#4d4dff'} onMouseLeave={(e) => e.currentTarget.style.color = '#d1d5db'}>Contact</li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold mb-6 text-white text-lg">Contact Info</h5>
            <div className="space-y-3 text-gray-300">
              <p className="flex items-center"><Phone className="w-4 h-4 mr-2" /> <a href="tel:+12097078138" className="hover:text-blue-300 transition-colors">(209) 707-8138</a></p>
              <p className="flex items-center"><Mail className="w-4 h-4 mr-2" /> <a href="mailto:alliancecargosolutionsinc@gmail.com" className="hover:text-blue-300 transition-colors">alliancecargosolutionsinc@gmail.com</a></p>
              <p className="flex items-center"><MapPin className="w-4 h-4 mr-2" /> East Bay, California, USA</p>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-12 pt-8 text-center">
          <p className="text-gray-400">&copy; 2025 Alliance Cargo Solutions Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
