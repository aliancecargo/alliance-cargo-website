import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Truck, MapPin, Phone, Mail, Clock, Shield, Users, Award, ChevronRight, Star, Globe, Package, Building2, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import emailjs from '@emailjs/browser';

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  highlight: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon, title, description, highlight }) => (
  <Card className="p-6 md:p-10 hover:shadow-2xl transition-all duration-300 border border-gray-200 bg-white group hover:-translate-y-2 rounded-3xl hover:border-gray-300">
    <div className="mb-6 md:mb-8">
      <div className="inline-flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-3xl text-white mb-4 md:mb-6 group-hover:scale-110 transition-transform duration-300" style={{background: 'linear-gradient(to bottom right, #000080, #1a1a80)'}}>
        {icon}
      </div>
      <Badge className="mb-3 md:mb-4 px-3 py-1 text-xs md:text-sm font-semibold bg-blue-50 text-blue-900 hover:bg-blue-50" style={{backgroundColor: '#e6f0ff', color: '#000080'}}>{highlight}</Badge>
      <h3 className="text-xl md:text-3xl font-bold text-gray-900 mb-3 md:mb-4 leading-tight">{title}</h3>
    </div>
    <p className="text-gray-600 leading-relaxed text-sm md:text-lg">{description}</p>
  </Card>
);

interface StatCardProps {
  number: string;
  label: string;
  icon: React.ReactNode;
}

const StatCard: React.FC<StatCardProps> = ({ number, label, icon }) => (
  <div className="text-center p-4 md:p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
    <div className="inline-flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-xl text-white mb-3 md:mb-4" style={{background: 'linear-gradient(to bottom right, #000080, #1a1a80)'}}>
      {icon}
    </div>
    <div className="text-2xl md:text-4xl font-bold text-gray-900 mb-1 md:mb-2">{number}</div>
    <div className="text-sm md:text-base text-gray-600 font-medium">{label}</div>
  </div>
);

interface ClientCardProps {
  logo: string;
  industry: string;
}

const ClientCard: React.FC<ClientCardProps> = ({ logo, industry }) => (
  <Card className="p-6 md:p-8 bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 group hover:-translate-y-1">
    <div className="text-center">
      <div className="flex items-center justify-center mb-3 md:mb-4">
        {logo.startsWith('/') ? (
          <img src={logo} alt="Client logo" className="w-32 h-32 md:w-36 md:h-36 object-contain rounded-lg" />
        ) : (
          <div className="text-5xl md:text-6xl">{logo}</div>
        )}
      </div>
      <div>
        <Badge className="px-3 py-1 text-xs md:text-sm font-semibold" style={{backgroundColor: '#e6f0ff', color: '#000080'}}>{industry}</Badge>
      </div>
    </div>
  </Card>
);

interface TestimonialCardProps {
  name: string;
  content: string;
  rating: number;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ name, content, rating }) => (
  <Card className="p-6 md:p-8 bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 group hover:-translate-y-1">
    <div className="flex mb-4 md:mb-6">
      {[...Array(rating)].map((_, i) => (
        <Star key={i} className="w-4 h-4 md:w-6 md:h-6" style={{fill: '#000080', color: '#000080'}} />
      ))}
    </div>
    <p className="text-gray-600 mb-4 md:mb-6 italic text-sm md:text-lg leading-relaxed">"{content}"</p>
    <div className="border-t pt-4 md:pt-6">
      <div className="font-bold text-gray-900 text-base md:text-lg">{name}</div>
    </div>
  </Card>
);

const AllianceCargoWebsite: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleContactSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage('');

    const form = e.currentTarget;
    const formData = new FormData(form);
    
    const templateParams = {
      from_name: formData.get('name'),
      from_email: formData.get('email'),
      phone: formData.get('phone'),
      message: formData.get('message'),
    };

    try {
      await emailjs.send(
        'service_8u4di5m',
        'template_2o473yn',
        templateParams,
        'Dw4iPZaEKJeeRa1PS'
      );
      setSubmitMessage('Thank you! Your message has been sent successfully.');
      form.reset();
    } catch (error) {
      console.error('EmailJS error:', error);
      setSubmitMessage('Sorry, there was an error sending your message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const services = [
    {
      icon: <Truck className="w-8 h-8" />,
      title: "Road Freight",
      description: "Comprehensive ground transportation within North America & Beyond, with real-time tracking and flexible scheduling.",
      highlight: "Reliable"
    },
    {
      icon: <Package className="w-8 h-8" />,
      title: "Intermodal Dray",
      description: "Short-distance transportation of shipping containers by truck, specifically connecting marine ports, rail yards, and other freight handling facilities to the final delivery destination or origin.",
      highlight: "Specialized"
    }
  ];

  const stats = [
    { number: "500+", label: "Global Clients", icon: <Building2 className="w-6 h-6" /> },
    { number: "10,000+", label: "Shipments Delivered", icon: <Package className="w-6 h-6" /> },
    { number: "30+", label: "States Served", icon: <Globe className="w-6 h-6" /> },
    { number: "24/7", label: "Expert Support", icon: <Clock className="w-6 h-6" /> }
  ];

  const clients = [
    {
      name: "",
      logo: "/Images/Tesla - Alliance Cargo Solutions.jpg",
      description: "Powering sustainable transportation with reliable logistics solutions for electric vehicle components.",
      industry: "Automotive"
    },
    {
      name: "",
      logo: "/Images/Landstar Global Logistics Alliance Cargo Solutions.png",
      description: "Supporting innovation with secure, time-critical delivery of technology components worldwide.",
      industry: "Logistics"
    },
    {
      name: "",
      logo: "/Images/NFI ALLIANCE CARGO SOLUTIONS.png",
      description: "Enabling e-commerce excellence through scalable warehousing and distribution solutions.",
      industry: "Supply chain"
    }
  ];

  const testimonials = [
    {
      name: "Erika S.",
      content: "Alliance Cargo has been our go-to logistics partner for over 2 years. Their reliability and professionalism are unmatched.",
      rating: 5
    },
    {
      name: "Jamie M.",
      content: "Exceptional service and competitive rates. They handle our time-sensitive deliveries with precision every time.",
      rating: 5
    },
    {
      name: "Tom F.",
      content: "Professional team, modern fleet, and excellent customer service. Highly recommend for any freight needs.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center cursor-pointer" onClick={scrollToTop}>
            <img 
              src="/Images/Alliancecargo.png" 
              alt="Alliance Cargo Logo" 
              className="h-16 w-auto px-2 hover:opacity-80 transition-opacity"
            />
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#" onClick={scrollToTop} className="text-gray-700 hover:transition-colors font-medium" onMouseEnter={(e) => e.currentTarget.style.color = '#000080'} onMouseLeave={(e) => e.currentTarget.style.color = '#374151'}>Home</a>
            <a href="#services" className="text-gray-700 hover:transition-colors font-medium" onMouseEnter={(e) => e.currentTarget.style.color = '#000080'} onMouseLeave={(e) => e.currentTarget.style.color = '#374151'}>Services</a>
            <a href="#clients" className="text-gray-700 hover:transition-colors font-medium" onMouseEnter={(e) => e.currentTarget.style.color = '#000080'} onMouseLeave={(e) => e.currentTarget.style.color = '#374151'}>Clients</a>
            <a href="#about" className="text-gray-700 hover:transition-colors font-medium" onMouseEnter={(e) => e.currentTarget.style.color = '#000080'} onMouseLeave={(e) => e.currentTarget.style.color = '#374151'}>About</a>
            <a href="#contact" className="text-gray-700 hover:transition-colors font-medium" onMouseEnter={(e) => e.currentTarget.style.color = '#000080'} onMouseLeave={(e) => e.currentTarget.style.color = '#374151'}>Contact</a>
            <Link to="/quote">
              <Button className="text-white font-semibold px-6 py-2 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300" style={{background: 'linear-gradient(to right, #000080, #1a1a80)'}} onMouseEnter={(e) => (e.target as HTMLElement).style.background = 'linear-gradient(to right, #1a1a80, #333399)'} onMouseLeave={(e) => (e.target as HTMLElement).style.background = 'linear-gradient(to right, #000080, #1a1a80)'}>Get Quote</Button>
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
              <a 
                href="#" 
                onClick={(e) => { e.preventDefault(); scrollToTop(); setIsMobileMenuOpen(false); }}
                className="block text-gray-700 hover:text-blue-800 font-medium py-2 px-4 rounded-lg hover:bg-blue-50 transition-colors"
              >
                Home
              </a>
              <a 
                href="#services" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-gray-700 hover:text-blue-800 font-medium py-2 px-4 rounded-lg hover:bg-blue-50 transition-colors"
              >
                Services
              </a>
              <a 
                href="#clients" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-gray-700 hover:text-blue-800 font-medium py-2 px-4 rounded-lg hover:bg-blue-50 transition-colors"
              >
                Clients
              </a>
              <a 
                href="#about" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-gray-700 hover:text-blue-800 font-medium py-2 px-4 rounded-lg hover:bg-blue-50 transition-colors"
              >
                About
              </a>
              <a 
                href="#contact" 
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

      {/* Hero Section */}
      <section className="relative py-16 md:py-32 overflow-hidden min-h-[80vh] md:min-h-[90vh] flex items-center">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/Images/Alliance Cargo Solutions.png')"
          }}
        ></div>
        {/* Dark Overlay for better text readability */}
        <div className="absolute inset-0 bg-black/75"></div>
        {/* Gradient Overlay for premium effect */}
        <div className="absolute inset-0" style={{background: 'linear-gradient(to right, rgba(0, 0, 128, 0.15), rgba(0, 0, 0, 0.2), rgba(26, 26, 128, 0.15))'}}></div>
        
        <div className="relative container mx-auto px-6 text-center z-10">
          <Badge className="mb-6 md:mb-8 px-4 md:px-6 py-2 md:py-3 text-xs md:text-sm font-semibold backdrop-blur-sm" style={{backgroundColor: 'rgba(0, 0, 128, 0.3)', color: '#e6f0ff', borderColor: 'rgba(0, 0, 128, 0.4)'}}>
            Serving California & Beyond
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-6xl lg:text-8xl font-bold mb-6 md:mb-8 text-white leading-tight drop-shadow-2xl">
            Reliable Freight &<br />
            <span style={{color: '#FFFFFF', textShadow: '2px 2px 4px rgba(0,0,0,1), 0 0 8px rgba(255,255,255,0.3)', fontWeight: '900', filter: 'brightness(1.1) contrast(1.2)'}}>Logistics Solutions</span>
          </h2>
          <p className="text-sm sm:text-lg md:text-xl lg:text-2xl text-gray-100 mb-8 md:mb-12 max-w-4xl mx-auto leading-relaxed drop-shadow-lg">
            Professional freight and logistics services throughout California and beyond. 
            Fast, secure, and reliable transportation for your business needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center">
            <Link to="/quote">
              <Button size="lg" className="w-full sm:w-auto px-8 md:px-12 py-4 md:py-5 text-lg md:text-xl font-bold rounded-xl transition-all duration-300 shadow-lg text-white hover:shadow-xl hover:scale-105" style={{background: 'linear-gradient(to right, #000080, #1a1a80)', border: 'none'}}> 
                Get Instant Quote
                <ChevronRight className="ml-2 md:ml-3 w-5 h-5 md:w-7 md:h-7" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="w-full sm:w-auto border-2 border-white text-white bg-white/20 hover:bg-white hover:text-gray-900 font-bold text-lg md:text-xl px-8 md:px-12 py-4 md:py-5 rounded-xl backdrop-blur-md transition-all duration-300 hover:scale-105 shadow-lg" style={{color: '#FFFFFF', textShadow: '1px 1px 2px rgba(0,0,0,0.8)'}}>
              Track Shipment
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12 md:mb-20">
            <Badge className="mb-4 md:mb-6 px-3 md:px-4 py-1 md:py-2 text-xs md:text-sm font-semibold" style={{backgroundColor: '#e6f0ff', color: '#000080'}}>Our Core Services</Badge>
            <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 text-gray-900">Specialized Transportation Solutions</h3>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Focused expertise in road freight and intermodal transportation, 
              delivering reliable logistics solutions across North America and beyond.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 max-w-5xl mx-auto">
            {services.map((service, index) => (
              <ServiceCard
                key={index}
                icon={service.icon}
                title={service.title}
                description={service.description}
                highlight={service.highlight}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 md:py-20" style={{background: 'linear-gradient(to bottom right, #eff6ff, rgba(0, 0, 128, 0.05))'}}>
        <div className="container mx-auto px-6">
          <div className="text-center mb-10 md:mb-16">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-2 md:mb-4">Alliance Cargo Solutions</h3>
            <p className="text-sm sm:text-base md:text-xl text-gray-600">Committed to excellence</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {stats.map((stat, index) => (
              <StatCard key={index} number={stat.number} label={stat.label} icon={stat.icon} />
            ))}
          </div>
        </div>
      </section>

      {/* Clients Section */}
      <section id="clients" className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12 md:mb-20">
            <Badge className="mb-4 md:mb-6 px-3 md:px-4 py-1 md:py-2 text-xs md:text-sm font-semibold" style={{backgroundColor: '#e6f0ff', color: '#000080'}}>Our Clients</Badge>
            <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 text-gray-900">Trusted by Industry Leaders</h3>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              From innovative startups to Fortune 500 companies, we partner with businesses 
              that shape the future of their industries.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 md:gap-8 max-w-4xl mx-auto">
            {clients.map((client, index) => (
              <ClientCard
                key={index}
                logo={client.logo}
                industry={client.industry}
              />
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 md:py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12 md:mb-16">
            <Badge className="mb-4 md:mb-6 px-3 md:px-4 py-1 md:py-2 text-xs md:text-sm font-semibold" style={{backgroundColor: '#e6f0ff', color: '#000080'}}>Why Choose Us</Badge>
            <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-6 md:mb-8 text-gray-900">
              Excellence in Every Delivery
            </h3>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 mb-8 md:mb-10 leading-relaxed max-w-3xl mx-auto">
              With over two decades of logistics expertise, Alliance Cargo has earned 
              the trust of industry leaders. Our commitment to innovation and 
              reliability makes us the preferred logistics partner for businesses of all sizes.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
            <div className="text-center p-6 md:p-8 bg-white rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 md:mb-6" style={{background: 'linear-gradient(to bottom right, #000080, #1a1a80)'}}>
                <Award className="w-6 h-6 md:w-8 md:h-8 text-white" />
              </div>
              <h4 className="font-bold text-gray-900 text-lg md:text-2xl mb-3 md:mb-4">Licensed & Insured</h4>
              <p className="text-gray-600 text-sm md:text-lg">Full compliance and comprehensive coverage</p>
            </div>
            <div className="text-center p-6 md:p-8 bg-white rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 md:mb-6" style={{background: 'linear-gradient(to bottom right, #000080, #1a1a80)'}}>
                <Users className="w-6 h-6 md:w-8 md:h-8 text-white" />
              </div>
              <h4 className="font-bold text-gray-900 text-lg md:text-2xl mb-3 md:mb-4">Expert Team</h4>
              <p className="text-gray-600 text-sm md:text-lg">Seasoned professionals with specialized logistics expertise</p>
            </div>
            <div className="text-center p-6 md:p-8 bg-white rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 md:mb-6" style={{background: 'linear-gradient(to bottom right, #000080, #1a1a80)'}}>
                <Shield className="w-6 h-6 md:w-8 md:h-8 text-white" />
              </div>
              <h4 className="font-bold text-gray-900 text-lg md:text-2xl mb-3 md:mb-4">Secure Transport</h4>
              <p className="text-gray-600 text-sm md:text-lg">Advanced security and tracking systems for safe delivery</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12 md:mb-20">
            <Badge className="mb-4 md:mb-6 px-3 md:px-4 py-1 md:py-2 text-xs md:text-sm font-semibold" style={{backgroundColor: '#e6f0ff', color: '#000080'}}>Testimonials</Badge>
            <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 text-gray-900">What Our Clients Say</h3>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Hear from the industry leaders who trust us with their most critical logistics needs
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard
                key={index}
                name={testimonial.name}
                content={testimonial.content}
                rating={testimonial.rating}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Business Solutions Section */}
      <section className="py-16" style={{background: 'linear-gradient(to right, #1e3a8a, #3b82f6)'}}>
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-5 gap-8 items-center">
            <div className="lg:col-span-2 order-2 lg:order-1">
              <img 
                src="/Images/Alliance Cargo Solutions Inc.png" 
                alt="Alliance Cargo Solutions Inc" 
                className="w-full h-auto rounded-lg shadow-lg"
              />
            </div>
            <div className="lg:col-span-3 order-1 lg:order-2">
              <h3 className="text-3xl md:text-4xl font-bold mb-4 text-white leading-tight">
                Alliance Cargo Solutions for Your Business
              </h3>
              <p className="text-lg text-white/90 mb-6 leading-relaxed">
                Leverage our reliable and efficient assets to grow and scale your business.
              </p>
              <a href="#contact">
                <Button className="bg-white hover:bg-gray-100 px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group" style={{color: '#000080'}}>
                  Explore Our Business Solutions
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12 md:mb-20">
            <Badge className="mb-4 md:mb-6 px-3 md:px-4 py-1 md:py-2 text-xs md:text-sm font-semibold" style={{backgroundColor: '#e6f0ff', color: '#000080'}}>Contact Us</Badge>
            <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 text-gray-900">Ready to Get Started?</h3>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Contact us for a customized logistics solution 
              that will transform your supply chain operations.
            </p>
          </div>
          <div className="max-w-2xl mx-auto">
            {/* Contact Form */}
            <Card className="p-6 md:p-8 bg-white border-0 shadow-lg">
              <h4 className="text-xl sm:text-2xl md:text-3xl font-bold mb-6 md:mb-8 text-gray-900 text-center">Send Us a Message</h4>
              {submitMessage && (
                <div className={`mb-6 p-4 rounded-lg text-center ${submitMessage.includes('Thank you') ? 'bg-green-50 text-green-800 border border-green-200' : 'bg-red-50 text-red-800 border border-red-200'}`}>
                  {submitMessage}
                </div>
              )}
              <form className="space-y-6" onSubmit={handleContactSubmit}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      placeholder="Enter your email address"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    placeholder="Enter your phone number"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-vertical"
                    placeholder="Tell us about your logistics needs..."
                  ></textarea>
                </div>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 text-lg font-semibold text-white rounded-lg transition-all duration-300 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{background: 'linear-gradient(to right, #000080, #1e3a8a)'}}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{backgroundColor: '#000080'}} className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12">
            <div>
              <div className="flex items-center mb-6">
                <img 
                  src="/Images/Alliancecargo.png" 
                  alt="Alliance Cargo Logo" 
                  className="h-16 w-auto filter brightness-0 invert"
                />
              </div>
              <p className="text-gray-300 leading-relaxed">
                Trusted by industry leaders worldwide. We deliver excellence through 
                innovative logistics solutions that connect businesses globally.
              </p>
            </div>
            <div>
              <h5 className="font-bold mb-6 text-white text-lg">Services</h5>
              <ul className="space-y-3 text-gray-300">
                <li><a href="#services" className="hover:text-blue-300 transition-colors cursor-pointer">Road Freight</a></li>
                <li><a href="#services" className="hover:text-blue-300 transition-colors cursor-pointer">Intermodal Dray</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold mb-6 text-white text-lg">Company</h5>
              <ul className="space-y-3 text-gray-300">
                <li><a href="#about" className="hover:text-blue-300 transition-colors cursor-pointer">About Us</a></li>
                <li><a href="#clients" className="hover:text-blue-300 transition-colors cursor-pointer">Our Clients</a></li>
                <li><a href="https://forms.gle/zM6H1e7owKxUqkiq9" target="_blank" rel="noopener noreferrer" className="hover:text-blue-300 transition-colors cursor-pointer">Careers</a></li>
                <li><a href="#contact" className="hover:text-blue-300 transition-colors cursor-pointer">Contact</a></li>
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
    </div>
  );
};

export default AllianceCargoWebsite;
