import React from 'react';
import { Truck, MapPin, Phone, Mail, Clock, Shield, Users, Award, ChevronRight, Star, Globe, Package, Building2, Plane, Ship, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  highlight: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon, title, description, highlight }) => (
  <Card className="p-8 hover:shadow-xl transition-all duration-300 border-0 bg-white group hover:-translate-y-1">
    <div className="mb-6">
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-yellow-400 to-orange-500 text-white mb-4 group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <Badge className="mb-3 bg-yellow-100 text-yellow-800 hover:bg-yellow-100">{highlight}</Badge>
      <h3 className="text-2xl font-bold text-gray-900 mb-3">{title}</h3>
    </div>
    <p className="text-gray-600 leading-relaxed text-lg">{description}</p>
  </Card>
);

interface StatCardProps {
  number: string;
  label: string;
  icon: React.ReactNode;
}

const StatCard: React.FC<StatCardProps> = ({ number, label, icon }) => (
  <div className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
    <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-400 to-orange-500 text-white mb-4">
      {icon}
    </div>
    <div className="text-4xl font-bold text-gray-900 mb-2">{number}</div>
    <div className="text-gray-600 font-medium">{label}</div>
  </div>
);

interface ClientCardProps {
  name: string;
  logo: string;
  description: string;
  industry: string;
}

const ClientCard: React.FC<ClientCardProps> = ({ name, logo, description, industry }) => (
  <Card className="p-8 bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 group hover:-translate-y-1">
    <div className="flex items-center mb-6">
      <div className="text-4xl mr-4">{logo}</div>
      <div>
        <h3 className="text-2xl font-bold text-gray-900">{name}</h3>
        <Badge className="mt-1 bg-blue-100 text-blue-800">{industry}</Badge>
      </div>
    </div>
    <p className="text-gray-600 leading-relaxed text-lg">{description}</p>
    <div className="mt-6 flex items-center text-green-600">
      <CheckCircle className="w-5 h-5 mr-2" />
      <span className="font-medium">Trusted Partner</span>
    </div>
  </Card>
);

interface TestimonialCardProps {
  name: string;
  company: string;
  content: string;
  rating: number;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ name, company, content, rating }) => (
  <Card className="p-8 bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 group hover:-translate-y-1">
    <div className="flex mb-6">
      {[...Array(rating)].map((_, i) => (
        <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
      ))}
    </div>
    <p className="text-gray-600 mb-6 italic text-lg leading-relaxed">"{content}"</p>
    <div className="border-t pt-6">
      <div className="font-bold text-gray-900 text-lg">{name}</div>
      <div className="text-gray-600 font-medium">{company}</div>
    </div>
  </Card>
);

const AllianceCargoWebsite: React.FC = () => {
  const services = [
    {
      icon: <Plane className="w-8 h-8" />,
      title: "Air Freight",
      description: "Global air cargo solutions with priority handling and express delivery options for time-sensitive shipments.",
      highlight: "Express"
    },
    {
      icon: <Ship className="w-8 h-8" />,
      title: "Ocean Freight",
      description: "Cost-effective international shipping with full container load (FCL) and less container load (LCL) options.",
      highlight: "Global"
    },
    {
      icon: <Truck className="w-8 h-8" />,
      title: "Road Freight",
      description: "Comprehensive ground transportation across North America with real-time tracking and flexible scheduling.",
      highlight: "Reliable"
    },
    {
      icon: <Package className="w-8 h-8" />,
      title: "Warehousing",
      description: "State-of-the-art storage facilities with inventory management and distribution services.",
      highlight: "Secure"
    }
  ];

  const stats = [
    { number: "2,500+", label: "Global Clients", icon: <Building2 className="w-6 h-6" /> },
    { number: "1M+", label: "Shipments Delivered", icon: <Package className="w-6 h-6" /> },
    { number: "150+", label: "Countries Served", icon: <Globe className="w-6 h-6" /> },
    { number: "24/7", label: "Expert Support", icon: <Clock className="w-6 h-6" /> }
  ];

  const clients = [
    {
      name: "Tesla",
      logo: "🚗",
      description: "Powering sustainable transportation with reliable logistics solutions for electric vehicle components.",
      industry: "Automotive"
    },
    {
      name: "Apple",
      logo: "🍎",
      description: "Supporting innovation with secure, time-critical delivery of technology components worldwide.",
      industry: "Technology"
    },
    {
      name: "Amazon",
      logo: "📦",
      description: "Enabling e-commerce excellence through scalable warehousing and distribution solutions.",
      industry: "E-commerce"
    },
    {
      name: "Boeing",
      logo: "✈️",
      description: "Delivering aerospace components with precision timing and specialized handling requirements.",
      industry: "Aerospace"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      company: "Tech Solutions Inc.",
      content: "Alliance Cargo has been our go-to logistics partner for over 2 years. Their reliability and professionalism are unmatched.",
      rating: 5
    },
    {
      name: "Mike Chen",
      company: "Bay Area Manufacturing",
      content: "Exceptional service and competitive rates. They handle our time-sensitive deliveries with precision every time.",
      rating: 5
    },
    {
      name: "Lisa Rodriguez",
      company: "Golden Gate Retail",
      content: "Professional team, modern fleet, and excellent customer service. Highly recommend for any freight needs.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl">
              <Truck className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Alliance Cargo</h1>
              <p className="text-sm text-gray-600">Global Logistics Solutions</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#services" className="text-gray-700 hover:text-yellow-600 transition-colors font-medium">Services</a>
            <a href="#clients" className="text-gray-700 hover:text-yellow-600 transition-colors font-medium">Clients</a>
            <a href="#about" className="text-gray-700 hover:text-yellow-600 transition-colors font-medium">About</a>
            <a href="#contact" className="text-gray-700 hover:text-yellow-600 transition-colors font-medium">Contact</a>
            <Button className="bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-white font-semibold px-6 py-2 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">Get Quote</Button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-32 overflow-hidden min-h-[90vh] flex items-center">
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
        <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/15 via-black/20 to-orange-500/15"></div>
        
        <div className="relative container mx-auto px-6 text-center z-10">
          <Badge className="mb-8 bg-yellow-400/30 text-yellow-100 border-yellow-400/40 px-6 py-3 text-sm font-semibold backdrop-blur-sm">
            Serving California & Beyond
          </Badge>
          <h2 className="text-6xl md:text-8xl font-bold mb-8 text-white leading-tight drop-shadow-2xl">
            Reliable Freight &<br />
            <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">Logistics Solutions</span>
          </h2>
          <p className="text-2xl text-gray-100 mb-12 max-w-4xl mx-auto leading-relaxed drop-shadow-lg">
            Professional freight and logistics services throughout California and beyond. 
            Fast, secure, and reliable transportation for your business needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button size="lg" className="bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-white font-bold text-xl px-12 py-5 rounded-xl shadow-2xl hover:shadow-yellow-500/25 transition-all duration-300 transform hover:-translate-y-1 hover:scale-105">
              Explore Solutions
              <ChevronRight className="ml-3 w-7 h-7" />
            </Button>
            <Button size="lg" variant="outline" className="border-2 border-white/60 text-white bg-white/10 hover:bg-white/25 font-semibold text-xl px-12 py-5 rounded-xl backdrop-blur-md transition-all duration-300 hover:scale-105 shadow-lg">
              Track Shipment
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <Badge className="mb-6 bg-yellow-100 text-yellow-800 px-4 py-2 font-semibold">Our Solutions</Badge>
            <h3 className="text-5xl font-bold mb-6 text-gray-900">Comprehensive Logistics Services</h3>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              From air freight to warehousing, we provide end-to-end logistics solutions 
              that power your business growth across global markets.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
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
      <section className="py-20 bg-gradient-to-br from-yellow-50 to-orange-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-gray-900 mb-4">Trusted Worldwide</h3>
            <p className="text-xl text-gray-600">Numbers that speak to our commitment to excellence</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <StatCard key={index} number={stat.number} label={stat.label} icon={stat.icon} />
            ))}
          </div>
        </div>
      </section>

      {/* Clients Section */}
      <section id="clients" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <Badge className="mb-6 bg-blue-100 text-blue-800 px-4 py-2 font-semibold">Our Clients</Badge>
            <h3 className="text-5xl font-bold mb-6 text-gray-900">Trusted by Industry Leaders</h3>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              From innovative startups to Fortune 500 companies, we partner with businesses 
              that shape the future of their industries.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {clients.map((client, index) => (
              <ClientCard
                key={index}
                name={client.name}
                logo={client.logo}
                description={client.description}
                industry={client.industry}
              />
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge className="mb-6 bg-green-100 text-green-800 px-4 py-2 font-semibold">Why Choose Us</Badge>
              <h3 className="text-5xl font-bold mb-8 text-gray-900">
                Excellence in Every Delivery
              </h3>
              <p className="text-xl text-gray-600 mb-10 leading-relaxed">
                With over two decades of global logistics expertise, Alliance Cargo has earned 
                the trust of industry leaders worldwide. Our commitment to innovation and 
                reliability makes us the preferred logistics partner for businesses of all sizes.
              </p>
              <div className="space-y-6">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center mr-4">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg">Licensed & Insured</h4>
                    <p className="text-gray-600">Full compliance and comprehensive coverage</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center mr-4">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg">Expert Team</h4>
                    <p className="text-gray-600">Seasoned professionals with global expertise</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center mr-4">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg">Secure Transport</h4>
                    <p className="text-gray-600">Advanced security and tracking systems</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center mr-4">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg">24/7 Support</h4>
                    <p className="text-gray-600">Round-the-clock customer assistance</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-3xl p-12 text-center shadow-2xl">
              <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl p-8 inline-block mb-8">
                <Globe className="w-24 h-24 text-white mx-auto" />
              </div>
              <h4 className="text-3xl font-bold mb-6 text-gray-900">Global Network</h4>
              <p className="text-gray-600 text-lg leading-relaxed">
                Our extensive network spans 150+ countries with strategic partnerships 
                and state-of-the-art facilities to ensure seamless global logistics operations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <Badge className="mb-6 bg-purple-100 text-purple-800 px-4 py-2 font-semibold">Testimonials</Badge>
            <h3 className="text-5xl font-bold mb-6 text-gray-900">What Our Clients Say</h3>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Hear from the industry leaders who trust us with their most critical logistics needs
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard
                key={index}
                name={testimonial.name}
                company={testimonial.company}
                content={testimonial.content}
                rating={testimonial.rating}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Business Solutions Section */}
      <section className="py-16 bg-gradient-to-r from-yellow-400 to-orange-500">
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
              <Button className="bg-red-600 hover:bg-red-700 text-white font-semibold text-base px-6 py-3 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300">
                Explore Our Business Solutions
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <Badge className="mb-6 bg-green-100 text-green-800 px-4 py-2 font-semibold">Contact Us</Badge>
            <h3 className="text-5xl font-bold mb-6 text-gray-900">Ready to Get Started?</h3>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Join industry leaders like Tesla and Apple. Contact us for a customized logistics solution 
              that will transform your supply chain operations.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="p-8 text-center bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 group hover:-translate-y-1">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Phone className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-2xl font-bold mb-4 text-gray-900">Call Us</h4>
              <p className="text-gray-900 font-semibold text-lg">(415) 555-0123</p>
              <p className="text-gray-600 mt-2">24/7 Expert Support Available</p>
            </Card>
            <Card className="p-8 text-center bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 group hover:-translate-y-1">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-2xl font-bold mb-4 text-gray-900">Email Us</h4>
              <p className="text-gray-900 font-semibold text-lg">info@alliancecargo.com</p>
              <p className="text-gray-600 mt-2">Quick Response Guaranteed</p>
            </Card>
            <Card className="p-8 text-center bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 group hover:-translate-y-1">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <MapPin className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-2xl font-bold mb-4 text-gray-900">Global Offices</h4>
              <p className="text-gray-900 font-semibold text-lg">San Francisco, CA</p>
              <p className="text-gray-600 mt-2">Worldwide Coverage</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 py-16">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12">
            <div>
              <div className="flex items-center space-x-4 mb-6">
                <div className="p-3 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl">
                  <Truck className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white">Alliance Cargo</h4>
                  <p className="text-gray-400">Global Logistics Solutions</p>
                </div>
              </div>
              <p className="text-gray-300 leading-relaxed">
                Trusted by industry leaders worldwide. We deliver excellence through 
                innovative logistics solutions that connect businesses globally.
              </p>
            </div>
            <div>
              <h5 className="font-bold mb-6 text-white text-lg">Services</h5>
              <ul className="space-y-3 text-gray-300">
                <li className="hover:text-yellow-400 transition-colors cursor-pointer">Air Freight</li>
                <li className="hover:text-yellow-400 transition-colors cursor-pointer">Ocean Freight</li>
                <li className="hover:text-yellow-400 transition-colors cursor-pointer">Road Freight</li>
                <li className="hover:text-yellow-400 transition-colors cursor-pointer">Warehousing</li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold mb-6 text-white text-lg">Company</h5>
              <ul className="space-y-3 text-gray-300">
                <li className="hover:text-yellow-400 transition-colors cursor-pointer">About Us</li>
                <li className="hover:text-yellow-400 transition-colors cursor-pointer">Our Clients</li>
                <li className="hover:text-yellow-400 transition-colors cursor-pointer">Careers</li>
                <li className="hover:text-yellow-400 transition-colors cursor-pointer">Contact</li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold mb-6 text-white text-lg">Contact Info</h5>
              <div className="space-y-3 text-gray-300">
                <p className="flex items-center"><Phone className="w-4 h-4 mr-2" /> (415) 555-0123</p>
                <p className="flex items-center"><Mail className="w-4 h-4 mr-2" /> info@alliancecargo.com</p>
                <p className="flex items-center"><MapPin className="w-4 h-4 mr-2" /> San Francisco, CA</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-12 pt-8 text-center">
            <p className="text-gray-400">&copy; 2024 Alliance Cargo Solutions Inc. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AllianceCargoWebsite;
