import React, { useState } from 'react';
import { Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import emailjs from '@emailjs/browser';
import Header from './Header';
import Footer from './Footer';

const QuotePage: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  const [weightUnit, setWeightUnit] = useState('lbs');

  const handleQuoteSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage('');

    const form = e.currentTarget;
    const formData = new FormData(form);
    
    // Handle weight properly based on unit selection
    let weightValue = '';
    if (weightUnit === 'unknown') {
      weightValue = 'Weight unknown - to be determined';
    } else {
      const weightInput = formData.get('weight');
      weightValue = weightInput ? `${weightInput} ${weightUnit.toUpperCase()}` : 'Not specified';
    }

    const templateParams = {
      name: formData.get('name'),
      company: formData.get('company') || '',
      email: formData.get('email'),
      phone: formData.get('phone'),
      pickupLocation: formData.get('pickupLocation'),
      deliveryLocation: formData.get('deliveryLocation'),
      pickupDate: formData.get('pickupDate'),
      deliveryDate: formData.get('deliveryDate'),
      weight: weightValue,
      specialRequirements: formData.get('specialRequirements') || '',
    };

    try {
      await emailjs.send(
        'service_8u4di5m',
        'template_s32nt7t',
        templateParams,
        'Dw4iPZaEKJeeRa1PS'
      );
      setSubmitMessage('Thank you! Your quote request has been submitted successfully. We will get back to you within 24 hours with a detailed quote.');
      form.reset();
    } catch (error) {
      console.error('EmailJS error:', error);
      setSubmitMessage('Sorry, there was an error submitting your quote request. Please try again or contact us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };



  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8 md:py-12">
        <div className="max-w-4xl mx-auto">
          {/* Page Header */}
          <div className="text-center mb-8 md:mb-12">
            <Badge className="mb-4 md:mb-6 px-3 md:px-4 py-1 md:py-2 text-xs md:text-sm font-semibold" style={{backgroundColor: '#e6f0ff', color: '#000080'}}>Get Your Quote</Badge>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 text-gray-900">Request an Instant Quote</h1>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Get a customized logistics solution tailored to your specific shipping needs. 
              Fill out the form below and receive your detailed quote within 24 hours.
            </p>
          </div>

          {/* Quote Form */}
          <Card className="p-6 md:p-8 bg-white border-0 shadow-lg">
            {submitMessage && (
              <div className={`mb-6 p-4 rounded-lg ${submitMessage.includes('Thank you') ? 'bg-green-50 text-green-800 border border-green-200' : 'bg-red-50 text-red-800 border border-red-200'}`}>
                {submitMessage}
              </div>
            )}

            <form className="space-y-6" onSubmit={handleQuoteSubmit}>
              {/* Shipping Locations */}
              <div>
                <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-3 md:mb-4">
                  Shipping Locations
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="pickupLocation" className="block text-sm font-semibold text-gray-700 mb-2">
                    Pickup City & State, or US Zipcode
                  </label>
                  <input
                    type="text"
                    id="pickupLocation"
                    name="pickupLocation"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    placeholder="City, State or ZIP Code"
                  />
                </div>
                <div>
                  <label htmlFor="deliveryLocation" className="block text-sm font-semibold text-gray-700 mb-2">
                    Delivery City & State or US Zipcode
                  </label>
                  <input
                    type="text"
                    id="deliveryLocation"
                    name="deliveryLocation"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    placeholder="City, State or ZIP Code"
                  />
                </div>
                </div>
              </div>

              {/* Pickup and Delivery Dates */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="pickupDate" className="block text-sm font-semibold text-gray-700 mb-2">
                    Preferred Pickup Date
                  </label>
                  <input
                    type="date"
                    id="pickupDate"
                    name="pickupDate"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="deliveryDate" className="block text-sm font-semibold text-gray-700 mb-2">
                    Required Delivery Date
                  </label>
                  <input
                    type="date"
                    id="deliveryDate"
                    name="deliveryDate"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  />
                </div>
              </div>

              {/* Cargo Information */}
              <div>
                <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-3 md:mb-4">Cargo Information</h3>
                <div>
                  <label htmlFor="weight" className="block text-sm font-semibold text-gray-700 mb-2">
                    Total Weight
                  </label>
                  
                  {/* I don't know checkbox */}
                  <div className="mb-3">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={weightUnit === 'unknown'}
                        onChange={(e) => setWeightUnit(e.target.checked ? 'unknown' : 'lbs')}
                        className="mr-2 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      />
                      <span className="text-sm text-gray-700">I don't know the weight</span>
                    </label>
                  </div>

                  {/* Weight input and unit selection - only show if not "I don't know" */}
                  {weightUnit !== 'unknown' && (
                    <div className="space-y-3">
                      <div className="flex gap-4">
                        <button
                          type="button"
                          onClick={() => setWeightUnit('lbs')}
                          className={`px-4 py-2 text-sm font-medium rounded-lg border transition-colors ${
                            weightUnit === 'lbs' 
                              ? 'bg-blue-600 text-white border-blue-600' 
                              : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                          }`}
                        >
                          LBS
                        </button>
                        <button
                          type="button"
                          onClick={() => setWeightUnit('kg')}
                          className={`px-4 py-2 text-sm font-medium rounded-lg border transition-colors ${
                            weightUnit === 'kg' 
                              ? 'bg-blue-600 text-white border-blue-600' 
                              : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                          }`}
                        >
                          KG
                        </button>
                      </div>
                      <input
                        type="number"
                        id="weight"
                        name="weight"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        placeholder={`Enter weight in ${weightUnit.toUpperCase()}`}
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Contact Information */}
              <div>
                <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-3 md:mb-4">Contact Information</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                      Name *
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
                    <label htmlFor="company" className="block text-sm font-semibold text-gray-700 mb-2">
                      Company Name
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      placeholder="Enter your company name"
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
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      placeholder="Enter your phone number"
                    />
                  </div>
                </div>
              </div>

              {/* Special Requirements */}
              <div>
                <label htmlFor="specialRequirements" className="block text-sm font-semibold text-gray-700 mb-2">
                  Special Requirements or Comments
                </label>
                <textarea
                  id="specialRequirements"
                  name="specialRequirements"
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-vertical"
                  placeholder="Any special handling requirements, time constraints, or additional information..."
                ></textarea>
              </div>

              {/* Submit Button */}
              <div className="text-center">
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-12 py-4 text-lg font-semibold text-white rounded-lg transition-all duration-300 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{background: 'linear-gradient(to right, #000080, #1e3a8a)'}}
                >
                  {isSubmitting ? (
                    <div className="flex items-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Submitting Request...
                    </div>
                  ) : (
                    'Submit'
                  )}
                </Button>
                <p className="text-sm text-gray-600 mt-4">
                  <Clock className="w-4 h-4 inline mr-1" />
                  You will receive your detailed quote within 24 hours.
                </p>
              </div>
            </form>
          </Card>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default QuotePage;
