import React from 'react';
import { Award, Users, Globe, Factory, CheckCircle, Target, Eye, Heart } from 'lucide-react';
import AnimatedCounter from '../components/AnimatedCounter';

const AboutPage: React.FC = () => {
  const milestones = [
    { year: '2004', event: 'Company Founded', description: 'Sailin established as a wire mesh manufacturer' },
    { year: '2008', event: 'ISO 9001 Certification', description: 'Achieved international quality standards' },
    { year: '2012', event: 'Global Expansion', description: 'Started exporting to 20+ countries' },
    { year: '2016', event: 'Advanced Manufacturing', description: 'Upgraded to automated production lines' },
    { year: '2020', event: 'Digital Transformation', description: 'Launched online B2B platform' },
    { year: '2024', event: '20 Years Excellence', description: 'Celebrating two decades of quality service' }
  ];

  const values = [
    {
      icon: <Target className="w-12 h-12 text-blue-600" />,
      title: 'Quality First',
      description: 'We never compromise on quality. Every product undergoes rigorous testing to meet international standards.'
    },
    {
      icon: <Users className="w-12 h-12 text-blue-600" />,
      title: 'Customer Focus',
      description: 'Our customers are at the heart of everything we do. We build lasting relationships through exceptional service.'
    },
    {
      icon: <Eye className="w-12 h-12 text-blue-600" />,
      title: 'Innovation',
      description: 'We continuously invest in new technologies and processes to deliver cutting-edge solutions.'
    },
    {
      icon: <Heart className="w-12 h-12 text-blue-600" />,
      title: 'Integrity',
      description: 'We conduct business with honesty, transparency, and ethical practices in all our operations.'
    }
  ];

  const certifications = [
    {
      name: 'ISO 9001:2015',
      description: 'Quality Management System',
      image: 'https://images.pexels.com/photos/416978/pexels-photo-416978.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      name: 'CE Marking',
      description: 'European Conformity',
      image: 'https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      name: 'ASTM Standards',
      description: 'American Society for Testing Materials',
      image: 'https://images.pexels.com/photos/221540/pexels-photo-221540.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      name: 'SGS Certified',
      description: 'Third-party Quality Verification',
      image: 'https://images.pexels.com/photos/162553/keys-workshop-mechanic-tools-162553.jpeg?auto=compress&cs=tinysrgb&w=300'
    }
  ];

  const team = [
    {
      name: 'David Chen',
      position: 'CEO & Founder',
      image: 'https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?auto=compress&cs=tinysrgb&w=300',
      description: '20+ years experience in wire mesh manufacturing and international trade'
    },
    {
      name: 'Sarah Wang',
      position: 'Quality Director',
      image: 'https://images.pexels.com/photos/416978/pexels-photo-416978.jpeg?auto=compress&cs=tinysrgb&w=300',
      description: 'Expert in quality control systems and international standards compliance'
    },
    {
      name: 'Michael Liu',
      position: 'Export Manager',
      image: 'https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=300',
      description: 'Specialized in global logistics and customer relationship management'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6 animate-in slide-in-from-top-8 duration-1000">
              About Sailin
            </h1>
            <p className="text-xl text-blue-100 mb-8 animate-in slide-in-from-top-8 duration-1000 delay-300">
              Two decades of excellence in wire mesh manufacturing and global trade
            </p>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-12">
              <div className="text-center animate-in slide-in-from-bottom-8 duration-1000 delay-500">
                <div className="text-4xl font-bold mb-2">
                  <AnimatedCounter end={20} duration={2000} />+
                </div>
                <p className="text-blue-100">Years Experience</p>
              </div>
              <div className="text-center animate-in slide-in-from-bottom-8 duration-1000 delay-700">
                <div className="text-4xl font-bold mb-2">
                  <AnimatedCounter end={50} duration={2000} />+
                </div>
                <p className="text-blue-100">Countries Served</p>
              </div>
              <div className="text-center animate-in slide-in-from-bottom-8 duration-1000 delay-900">
                <div className="text-4xl font-bold mb-2">
                  <AnimatedCounter end={10000} duration={2000} />+
                </div>
                <p className="text-blue-100">Happy Customers</p>
              </div>
              <div className="text-center animate-in slide-in-from-bottom-8 duration-1000 delay-1100">
                <div className="text-4xl font-bold mb-2">
                  <AnimatedCounter end={99} duration={2000} />.9%
                </div>
                <p className="text-blue-100">Customer Satisfaction</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Story</h2>
              <p className="text-xl text-gray-600">
                From humble beginnings to global leadership in wire mesh solutions
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <img
                  src="https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Sailin Factory"
                  className="rounded-lg shadow-lg"
                />
              </div>
              <div className="space-y-6">
                <p className="text-gray-700 leading-relaxed">
                  Founded in 2004, Sailin began as a small wire mesh manufacturer with a vision to provide 
                  high-quality products to the global market. Our founder, David Chen, recognized the growing 
                  demand for reliable wire mesh solutions in construction, industrial, and agricultural sectors.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Over the past two decades, we have grown from a local supplier to an internationally 
                  recognized manufacturer, serving customers in over 50 countries. Our commitment to quality, 
                  innovation, and customer satisfaction has been the driving force behind our success.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Today, Sailin stands as a testament to what can be achieved through dedication, hard work, 
                  and an unwavering commitment to excellence. We continue to invest in advanced manufacturing 
                  technologies and expand our product range to meet evolving market needs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Journey</h2>
            <p className="text-xl text-gray-600">
              Key milestones in our 20-year journey of growth and innovation
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-blue-200"></div>
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className={`relative flex items-center mb-12 ${
                    index % 2 === 0 ? 'justify-start' : 'justify-end'
                  }`}
                >
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
                      <div className="text-2xl font-bold text-blue-600 mb-2">{milestone.year}</div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">{milestone.event}</h3>
                      <p className="text-gray-600">{milestone.description}</p>
                    </div>
                  </div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-blue-600 rounded-full border-4 border-white shadow-lg"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-xl text-gray-600">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 text-center group"
              >
                <div className="mb-6 group-hover:scale-110 transition-transform duration-300">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Certifications & Standards</h2>
            <p className="text-xl text-gray-600">
              Our commitment to quality is validated by international certifications
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="bg-gray-50 p-6 rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 text-center group"
              >
                <div className="relative overflow-hidden rounded-lg mb-4">
                  <img
                    src={cert.image}
                    alt={cert.name}
                    className="w-full h-32 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{cert.name}</h3>
                <p className="text-gray-600 text-sm">{cert.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Leadership Team</h2>
            <p className="text-xl text-gray-600">
              Meet the experienced professionals leading Sailin's growth
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 text-center group"
              >
                <div className="relative overflow-hidden rounded-full w-32 h-32 mx-auto mb-4">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-blue-600 font-semibold mb-3">{member.position}</p>
                <p className="text-gray-600 text-sm">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-4xl font-bold mb-4">Ready to Work With Us?</h2>
            <p className="text-xl mb-8 text-blue-100">
              Join thousands of satisfied customers who trust Sailin for their wire mesh and hardware needs.
            </p>
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <a
                href="/contact"
                className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Contact Us Today
              </a>
              <a
                href="/products"
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-blue-600 transition-all duration-300"
              >
                View Our Products
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;