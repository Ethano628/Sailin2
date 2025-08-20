import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Search, Filter, Grid, List, ArrowRight, Star } from 'lucide-react';

const ProductsPage: React.FC = () => {
  const { category } = useParams();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(category || 'all');

  const categories = [
    { id: 'all', name: 'All Products', count: 48 },
    { id: 'wire-mesh', name: 'Wire Mesh', count: 15 },
    { id: 'welded-mesh', name: 'Welded Mesh', count: 12 },
    { id: 'filter-mesh', name: 'Filter Mesh', count: 8 },
    { id: 'fence-panels', name: 'Fence Panels', count: 7 },
    { id: 'hardware', name: 'Hardware Accessories', count: 6 }
  ];

  const products = [
    {
      id: 'welded-wire-mesh-001',
      name: 'Galvanized Welded Wire Mesh',
      category: 'welded-mesh',
      image: 'https://images.pexels.com/photos/416978/pexels-photo-416978.jpeg?auto=compress&cs=tinysrgb&w=600',
      price: 'Contact for Quote',
      specifications: {
        material: 'Galvanized Steel',
        wireGauge: '14-16 AWG',
        meshSize: '1/2" x 1/2"',
        rollWidth: '3ft - 6ft'
      },
      applications: ['Construction', 'Fencing', 'Reinforcement'],
      rating: 4.8,
      reviews: 24
    },
    {
      id: 'stainless-filter-mesh-002',
      name: 'Stainless Steel Filter Mesh',
      category: 'filter-mesh',
      image: 'https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=600',
      price: 'Contact for Quote',
      specifications: {
        material: 'SS304/SS316',
        wireGauge: '20-40 mesh',
        meshSize: '0.5mm - 2mm',
        rollWidth: '1m - 2m'
      },
      applications: ['Filtration', 'Water Treatment', 'Chemical Processing'],
      rating: 4.9,
      reviews: 18
    },
    {
      id: 'security-fence-panel-003',
      name: 'Security Fence Panels',
      category: 'fence-panels',
      image: 'https://images.pexels.com/photos/221540/pexels-photo-221540.jpeg?auto=compress&cs=tinysrgb&w=600',
      price: 'Contact for Quote',
      specifications: {
        material: 'Powder Coated Steel',
        height: '6ft - 8ft',
        width: '8ft panels',
        wireGauge: '12 AWG'
      },
      applications: ['Security', 'Perimeter Protection', 'Industrial Sites'],
      rating: 4.7,
      reviews: 31
    },
    {
      id: 'hardware-bolts-004',
      name: 'Stainless Steel Bolts & Nuts',
      category: 'hardware',
      image: 'https://images.pexels.com/photos/162553/keys-workshop-mechanic-tools-162553.jpeg?auto=compress&cs=tinysrgb&w=600',
      price: 'Contact for Quote',
      specifications: {
        material: 'SS304/SS316',
        sizes: 'M6 - M20',
        length: '20mm - 200mm',
        finish: 'Polished'
      },
      applications: ['Installation', 'Mounting', 'Fastening'],
      rating: 4.6,
      reviews: 42
    },
    {
      id: 'woven-wire-mesh-005',
      name: 'Woven Wire Mesh',
      category: 'wire-mesh',
      image: 'https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?auto=compress&cs=tinysrgb&w=600',
      price: 'Contact for Quote',
      specifications: {
        material: 'Carbon Steel',
        wireGauge: '18-22 AWG',
        meshSize: '2mm - 10mm',
        rollWidth: '1m - 2m'
      },
      applications: ['Screening', 'Separation', 'Protection'],
      rating: 4.5,
      reviews: 15
    },
    {
      id: 'expanded-metal-mesh-006',
      name: 'Expanded Metal Mesh',
      category: 'wire-mesh',
      image: 'https://images.pexels.com/photos/416978/pexels-photo-416978.jpeg?auto=compress&cs=tinysrgb&w=600',
      price: 'Contact for Quote',
      specifications: {
        material: 'Aluminum/Steel',
        thickness: '1mm - 3mm',
        meshSize: '10mm x 20mm',
        sheetSize: '1m x 2m'
      },
      applications: ['Ventilation', 'Decoration', 'Walkways'],
      rating: 4.4,
      reviews: 28
    }
  ];

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.applications.some(app => app.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {category ? categories.find(c => c.id === category)?.name : 'Our Products'}
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Discover our comprehensive range of premium wire mesh and hardware solutions designed for industrial applications worldwide
            </p>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className="lg:w-1/4">
            <div className="bg-white p-6 rounded-lg shadow-lg sticky top-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Product Categories</h3>
              <div className="space-y-2">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors flex justify-between items-center ${
                      selectedCategory === cat.id
                        ? 'bg-blue-100 text-blue-600 font-medium'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <span>{cat.name}</span>
                    <span className="text-sm text-gray-500">({cat.count})</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:w-3/4">
            {/* Search and View Controls */}
            <div className="bg-white p-6 rounded-lg shadow-lg mb-8">
              <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div className="flex items-center space-x-4">
                  <span className="text-gray-600">
                    {filteredProducts.length} products found
                  </span>
                  <div className="flex border border-gray-300 rounded-lg overflow-hidden">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`p-2 ${viewMode === 'grid' ? 'bg-blue-600 text-white' : 'bg-white text-gray-600'}`}
                    >
                      <Grid className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={`p-2 ${viewMode === 'list' ? 'bg-blue-600 text-white' : 'bg-white text-gray-600'}`}
                    >
                      <List className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Products Grid/List */}
            <div className={`grid gap-6 ${
              viewMode === 'grid' 
                ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3' 
                : 'grid-cols-1'
            }`}>
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className={`bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transform hover:scale-105 transition-all duration-300 group ${
                    viewMode === 'list' ? 'flex' : ''
                  }`}
                >
                  <div className={`relative overflow-hidden ${viewMode === 'list' ? 'w-1/3' : ''}`}>
                    <img
                      src={product.image}
                      alt={product.name}
                      className={`object-cover group-hover:scale-110 transition-transform duration-300 ${
                        viewMode === 'list' ? 'w-full h-full' : 'w-full h-48'
                      }`}
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                      <Link
                        to={`/product/${product.id}`}
                        className="opacity-0 group-hover:opacity-100 bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold transform translate-y-4 group-hover:translate-y-0 transition-all duration-300"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                  
                  <div className={`p-6 ${viewMode === 'list' ? 'flex-1' : ''}`}>
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                        {product.name}
                      </h3>
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="text-sm text-gray-600">{product.rating}</span>
                        <span className="text-sm text-gray-400">({product.reviews})</span>
                      </div>
                    </div>
                    
                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-gray-700 mb-2">Specifications:</h4>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        {Object.entries(product.specifications).map(([key, value]) => (
                          <div key={key}>
                            <span className="text-gray-500 capitalize">{key.replace(/([A-Z])/g, ' $1')}:</span>
                            <span className="text-gray-700 ml-1">{value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {product.applications.map((app, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-blue-100 text-blue-600 text-xs rounded-full"
                        >
                          {app}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-blue-600">{product.price}</span>
                      <Link
                        to={`/product/${product.id}`}
                        className="text-blue-600 font-semibold hover:text-blue-700 flex items-center space-x-1 group-hover:translate-x-1 transition-all duration-200"
                      >
                        <span>Learn More</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Section */}
            <div className="bg-blue-600 text-white p-8 rounded-lg mt-12 text-center">
              <h3 className="text-2xl font-bold mb-4">Can't Find What You're Looking For?</h3>
              <p className="text-blue-100 mb-6">
                We offer custom manufacturing solutions for specialized requirements. Contact our team for personalized quotes.
              </p>
              <Link
                to="/contact"
                className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 inline-flex items-center space-x-2"
              >
                <span>Request Custom Quote</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;