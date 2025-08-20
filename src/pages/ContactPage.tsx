import React from 'react';
import { Phone, Mail, MapPin, Clock, Globe, MessageSquare, Send } from 'lucide-react';
import InquiryForm from '../components/InquiryForm';

const ContactPage: React.FC = () => {
  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6 text-blue-600" />,
      title: 'Phone',
      details: ['+86 138 0000 0000', '+86 318 7500 000'],
      description: 'Call us for immediate assistance'
    },
    {
      icon: <Mail className="w-6 h-6 text-blue-600" />,
      title: 'Email',
      details: ['info@sailin-mesh.com', 'sales@sailin-mesh.com'],
      description: 'Send us your inquiries anytime'
    },
    {
      icon: <MapPin className="w-6 h-6 text-blue-600" />,
      title: 'Address',
      details: ['123 Industrial District', 'Anping County, Hebei, China 053600'],
      description: 'Visit our manufacturing facility'
    },
    {
      icon: <Clock className="w-6 h-6 text-blue-600" />,
      title: 'Business Hours',
      details: ['Monday - Friday: 8:00 AM - 6:00 PM', 'Saturday: 9:00 AM - 5:00 PM'],
      description: 'Beijing Time (GMT+8)'
    }
  ];

  const offices = [
    {
      city: 'Anping (Headquarters)',
      country: 'China',
      address: '123 Industrial District, Anping County, Hebei 053600',
      phone: '+86 138 0000 0000',
      email: 'info@sailin-mesh.com'
    },
    {
      city: 'Shanghai',
      country: 'China',
      address: '456 Export Zone, Shanghai 200000',
      phone: '+86 21 0000 0000',
      email: 'shanghai@sailin-mesh.com'
    },
    {
      city: 'Dubai',
      country: 'UAE',
      address: '789 Trade Center, Dubai, UAE',
      phone: '+971 4 000 0000',
      email: 'dubai@sailin-mesh.com'
    }
  ];

  const faqs = [
    {
      question: 'What is your minimum order quantity?',
      answer: 'Our MOQ varies by product type. For standard wire mesh, it\'s typically 100 square meters. For custom products, please contact us for specific requirements.'
    },
    {
      question: 'How long is your delivery time?',
      answer: 'Standard products: 7-15 days. Custom products: 15-30 days. Delivery time depends on order quantity and destination.'
    },
    {
      question: 'Do you provide samples?',
      answer: 'Yes, we provide free samples for most products. Sample delivery takes 3-7 days via express courier.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept T/T, L/C, Western Union, and PayPal. 30% deposit required, balance before shipment.'
    },
    {
      question: 'Do you offer custom manufacturing?',
      answer: 'Yes, we specialize in custom manufacturing. Send us your specifications and we\'ll provide a detailed quote.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Get in touch with our team for quotes, technical support, or any questions about our wire mesh and hardware solutions
            </p>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        {/* Contact Information Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {contactInfo.map((info, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 text-center group"
            >
              <div className="mb-4 group-hover:scale-110 transition-transform duration-300">
                {info.icon}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{info.title}</h3>
              <div className="space-y-1 mb-3">
                {info.details.map((detail, idx) => (
                  <p key={idx} className="text-gray-700 font-medium">{detail}</p>
                ))}
              </div>
              <p className="text-gray-500 text-sm">{info.description}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Contact Form */}
          <div>
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Send Us a Message</h2>
              <p className="text-gray-600">
                Fill out the form below and our team will get back to you within 24 hours with a detailed response.
              </p>
            </div>
            <InquiryForm />
          </div>

          {/* Map and Additional Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Find Us</h3>
              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="h-64 bg-gray-200 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-500">Interactive Map</p>
                    <p className="text-sm text-gray-400">Anping County, Hebei, China</p>
                  </div>
                </div>
                <div className="p-6">
                  <h4 className="font-semibold text-gray-900 mb-2">Sailin Wire Mesh Manufacturing</h4>
                  <p className="text-gray-600 mb-4">123 Industrial District, Anping County, Hebei, China 053600</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span className="flex items-center">
                      <Phone className="w-4 h-4 mr-1" />
                      +86 138 0000 0000
                    </span>
                    <span className="flex items-center">
                      <Mail className="w-4 h-4 mr-1" />
                      info@sailin-mesh.com
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Contact Options */}
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Quick Contact Options</h4>
              <div className="space-y-3">
                <a
                  href="tel:+8613800000000"
                  className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors group"
                >
                  <Phone className="w-5 h-5 text-blue-600 group-hover:scale-110 transition-transform" />
                  <div>
                    <p className="font-medium text-gray-900">Call Now</p>
                    <p className="text-sm text-gray-600">+86 138 0000 0000</p>
                  </div>
                </a>
                <a
                  href="mailto:info@sailin-mesh.com"
                  className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg hover:bg-green-100 transition-colors group"
                >
                  <Mail className="w-5 h-5 text-green-600 group-hover:scale-110 transition-transform" />
                  <div>
                    <p className="font-medium text-gray-900">Email Us</p>
                    <p className="text-sm text-gray-600">info@sailin-mesh.com</p>
                  </div>
                </a>
                <a
                  href="#"
                  className="flex items-center space-x-3 p-3 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors group"
                >
                  <MessageSquare className="w-5 h-5 text-purple-600 group-hover:scale-110 transition-transform" />
                  <div>
                    <p className="font-medium text-gray-900">Live Chat</p>
                    <p className="text-sm text-gray-600">Chat with our experts</p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Global Offices */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Global Presence</h2>
            <p className="text-gray-600">
              We have offices and representatives worldwide to serve you better
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {offices.map((office, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                <div className="flex items-center space-x-2 mb-4">
                  <Globe className="w-5 h-5 text-blue-600" />
                  <h3 className="text-lg font-semibold text-gray-900">
                    {office.city}
                  </h3>
                  <span className="text-sm text-gray-500">({office.country})</span>
                </div>
                <div className="space-y-2 text-sm text-gray-600">
                  <p className="flex items-start">
                    <MapPin className="w-4 h-4 mr-2 mt-0.5 text-gray-400 flex-shrink-0" />
                    {office.address}
                  </p>
                  <p className="flex items-center">
                    <Phone className="w-4 h-4 mr-2 text-gray-400" />
                    {office.phone}
                  </p>
                  <p className="flex items-center">
                    <Mail className="w-4 h-4 mr-2 text-gray-400" />
                    {office.email}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-gray-600">
              Quick answers to common questions about our products and services
            </p>
          </div>
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border-b border-gray-200 pb-6 last:border-b-0 last:pb-0"
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <p className="text-gray-600 mb-4">Can't find what you're looking for?</p>
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transform hover:scale-105 transition-all duration-300 inline-flex items-center space-x-2">
              <Send className="w-5 h-5" />
              <span>Ask a Question</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;