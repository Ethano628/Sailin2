import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, ArrowRight, Filter, Search } from 'lucide-react';

const CaseStudiesPage: React.FC = () => {
  const [selectedIndustry, setSelectedIndustry] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const industries = [
    { id: 'all', name: 'All Industries', count: 12 },
    { id: 'construction', name: 'Construction', count: 4 },
    { id: 'mining', name: 'Mining & Industrial', count: 3 },
    { id: 'agriculture', name: 'Agriculture', count: 2 },
    { id: 'water-treatment', name: 'Water Treatment', count: 2 },
    { id: 'security', name: 'Security & Fencing', count: 1 }
  ];

  const caseStudies = [
    {
      id: 1,
      title: 'High-Rise Construction Project in Dubai',
      industry: 'construction',
      location: 'Dubai, UAE',
      date: '2024-01-15',
      image: 'https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?auto=compress&cs=tinysrgb&w=800',
      challenge: 'A major construction company needed high-strength welded mesh for concrete reinforcement in a 50-story building project.',
      solution: 'We provided custom-sized galvanized welded mesh panels with enhanced tensile strength specifications.',
      results: [
        'Reduced installation time by 30%',
        'Improved structural integrity',
        'Cost savings of $50,000',
        'Zero quality issues during inspection'
      ],
      products: ['Galvanized Welded Wire Mesh', 'Reinforcement Bars', 'Tie Wire'],
      testimonial: {
        quote: "Sailin's wire mesh exceeded our expectations. The quality and precision helped us complete the project ahead of schedule.",
        author: "Ahmed Hassan",
        position: "Project Manager, Dubai Construction Ltd."
      }
    },
    {
      id: 2,
      title: 'Mining Operation Screening Solutions',
      industry: 'mining',
      location: 'Perth, Australia',
      date: '2023-11-20',
      image: 'https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=800',
      challenge: 'A mining company required durable screening mesh for ore separation that could withstand harsh conditions.',
      solution: 'We engineered heavy-duty woven wire mesh with specialized coating for corrosion resistance.',
      results: [
        'Extended mesh lifespan by 40%',
        'Improved separation efficiency',
        'Reduced maintenance costs',
        'Enhanced worker safety'
      ],
      products: ['Heavy-Duty Woven Mesh', 'Vibrating Screen Mesh', 'Support Frames'],
      testimonial: {
        quote: "The durability of Sailin's mesh in our harsh mining environment has been exceptional. Highly recommended.",
        author: "Sarah Mitchell",
        position: "Operations Director, AusMining Corp"
      }
    },
    {
      id: 3,
      title: 'Agricultural Fencing for Livestock Ranch',
      industry: 'agriculture',
      location: 'Texas, USA',
      date: '2023-09-10',
      image: 'https://images.pexels.com/photos/221540/pexels-photo-221540.jpeg?auto=compress&cs=tinysrgb&w=800',
      challenge: 'A large cattle ranch needed secure, cost-effective fencing for 500 acres of grazing land.',
      solution: 'We supplied galvanized field fence with matching gates and hardware accessories.',
      results: [
        'Secured 500 acres effectively',
        '25% cost reduction vs. alternatives',
        'Easy installation and maintenance',
        'Excellent livestock containment'
      ],
      products: ['Field Fence', 'Gate Hardware', 'Fence Posts', 'Barbed Wire'],
      testimonial: {
        quote: "Great quality fencing at competitive prices. Our cattle are secure and the installation was straightforward.",
        author: "John Rodriguez",
        position: "Ranch Owner, Lone Star Ranch"
      }
    },
    {
      id: 4,
      title: 'Water Treatment Plant Filtration System',
      industry: 'water-treatment',
      location: 'Singapore',
      date: '2023-07-05',
      image: 'https://images.pexels.com/photos/416978/pexels-photo-416978.jpeg?auto=compress&cs=tinysrgb&w=800',
      challenge: 'Municipal water treatment facility needed precision filter mesh for multi-stage filtration process.',
      solution: 'We manufactured stainless steel filter mesh with exact specifications for different filtration stages.',
      results: [
        'Improved water quality standards',
        'Reduced filter replacement frequency',
        'Enhanced system efficiency',
        'Compliance with health regulations'
      ],
      products: ['Stainless Steel Filter Mesh', 'Filter Frames', 'Support Grids'],
      testimonial: {
        quote: "Sailin's precision manufacturing met our exact specifications. The filtration performance has been outstanding.",
        author: "Dr. Li Wei",
        position: "Chief Engineer, Singapore Water Authority"
      }
    },
    {
      id: 5,
      title: 'Industrial Security Perimeter Fencing',
      industry: 'security',
      location: 'Manchester, UK',
      date: '2023-05-18',
      image: 'https://images.pexels.com/photos/162553/keys-workshop-mechanic-tools-162553.jpeg?auto=compress&cs=tinysrgb&w=800',
      challenge: 'Chemical plant required high-security perimeter fencing with anti-climb features.',
      solution: 'We provided 358 security mesh panels with razor wire and comprehensive gate systems.',
      results: [
        'Enhanced facility security',
        'Deterred unauthorized access',
        'Met insurance requirements',
        'Professional appearance'
      ],
      products: ['358 Security Mesh', 'Security Gates', 'Razor Wire', 'Mounting Hardware'],
      testimonial: {
        quote: "The security fencing provides excellent protection while maintaining a professional appearance.",
        author: "James Thompson",
        position: "Security Manager, ChemTech Industries"
      }
    },
    {
      id: 6,
      title: 'Bridge Construction Reinforcement',
      industry: 'construction',
      location: 'Mumbai, India',
      date: '2023-03-12',
      image: 'https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?auto=compress&cs=tinysrgb&w=800',
      challenge: 'Major bridge project required specialized reinforcement mesh for concrete deck construction.',
      solution: 'We supplied high-tensile welded mesh with custom spacing and reinforcement specifications.',
      results: [
        'Structural integrity achieved',
        'Faster construction timeline',
        'Reduced material waste',
        'Passed all safety inspections'
      ],
      products: ['High-Tensile Welded Mesh', 'Reinforcement Bars', 'Spacers'],
      testimonial: {
        quote: "Sailin's technical expertise and quality products were crucial to our bridge project's success.",
        author: "Raj Patel",
        position: "Chief Engineer, Mumbai Infrastructure"
      }
    }
  ];

  const filteredCaseStudies = caseStudies.filter(study => {
    const matchesIndustry = selectedIndustry === 'all' || study.industry === selectedIndustry;
    const matchesSearch = study.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         study.location.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesIndustry && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Case Studies</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Discover how Sailin's wire mesh and hardware solutions have helped clients achieve their project goals across various industries
            </p>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className="lg:w-1/4">
            <div className="bg-white p-6 rounded-lg shadow-lg sticky top-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Filter by Industry</h3>
              <div className="space-y-2 mb-6">
                {industries.map((industry) => (
                  <button
                    key={industry.id}
                    onClick={() => setSelectedIndustry(industry.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors flex justify-between items-center ${
                      selectedIndustry === industry.id
                        ? 'bg-blue-100 text-blue-600 font-medium'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <span>{industry.name}</span>
                    <span className="text-sm text-gray-500">({industry.count})</span>
                  </button>
                ))}
              </div>
              
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search case studies..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:w-3/4">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                {filteredCaseStudies.length} Case Studies Found
              </h2>
              <p className="text-gray-600">
                Real-world applications of our wire mesh and hardware solutions
              </p>
            </div>

            <div className="space-y-8">
              {filteredCaseStudies.map((study) => (
                <div
                  key={study.id}
                  className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transform hover:scale-[1.02] transition-all duration-300"
                >
                  <div className="md:flex">
                    <div className="md:w-1/3">
                      <img
                        src={study.image}
                        alt={study.title}
                        className="w-full h-64 md:h-full object-cover"
                      />
                    </div>
                    <div className="md:w-2/3 p-8">
                      <div className="flex items-center space-x-4 mb-4">
                        <span className="px-3 py-1 bg-blue-100 text-blue-600 text-sm rounded-full capitalize">
                          {study.industry.replace('-', ' ')}
                        </span>
                        <div className="flex items-center text-gray-500 text-sm">
                          <MapPin className="w-4 h-4 mr-1" />
                          {study.location}
                        </div>
                        <div className="flex items-center text-gray-500 text-sm">
                          <Calendar className="w-4 h-4 mr-1" />
                          {new Date(study.date).toLocaleDateString()}
                        </div>
                      </div>
                      
                      <h3 className="text-2xl font-bold text-gray-900 mb-4 hover:text-blue-600 transition-colors">
                        {study.title}
                      </h3>
                      
                      <div className="space-y-4 mb-6">
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-2">Challenge:</h4>
                          <p className="text-gray-600">{study.challenge}</p>
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-2">Solution:</h4>
                          <p className="text-gray-600">{study.solution}</p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-2">Key Results:</h4>
                          <ul className="space-y-1">
                            {study.results.slice(0, 2).map((result, index) => (
                              <li key={index} className="text-gray-600 text-sm flex items-center">
                                <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                                {result}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-2">Products Used:</h4>
                          <div className="flex flex-wrap gap-1">
                            {study.products.slice(0, 2).map((product, index) => (
                              <span
                                key={index}
                                className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded"
                              >
                                {product}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-blue-50 p-4 rounded-lg mb-4">
                        <p className="text-gray-700 italic mb-2">"{study.testimonial.quote}"</p>
                        <div className="text-sm">
                          <span className="font-semibold text-gray-900">{study.testimonial.author}</span>
                          <span className="text-gray-600"> - {study.testimonial.position}</span>
                        </div>
                      </div>
                      
                      <button className="text-blue-600 font-semibold hover:text-blue-700 flex items-center space-x-1 group">
                        <span>Read Full Case Study</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredCaseStudies.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">No case studies found matching your criteria.</p>
                <button
                  onClick={() => {
                    setSelectedIndustry('all');
                    setSearchTerm('');
                  }}
                  className="mt-4 text-blue-600 hover:text-blue-700 font-semibold"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-blue-600 text-white p-8 rounded-lg mt-16 text-center">
          <h3 className="text-2xl font-bold mb-4">Have a Similar Project?</h3>
          <p className="text-blue-100 mb-6">
            Let us help you find the perfect wire mesh and hardware solution for your specific requirements.
          </p>
          <Link
            to="/contact"
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 inline-flex items-center space-x-2"
          >
            <span>Discuss Your Project</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CaseStudiesPage;