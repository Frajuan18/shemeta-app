// components/ProductShowcase.jsx
"use client";

import { useState, useEffect } from 'react';

// Define the initial number of products to show
const PRODUCTS_PER_LOAD = 8;

export default function ProductShowcase() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  // NEW STATE: Controls how many products are currently visible
  const [visibleProductsCount, setVisibleProductsCount] = useState(PRODUCTS_PER_LOAD);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Fetch categories
        const categoriesResponse = await fetch('https://fakestoreapi.com/products/categories');
        const categoriesData = await categoriesResponse.json();
        setCategories(['all', ...categoriesData]);

        // Fetch products
        const productsResponse = await fetch('https://fakestoreapi.com/products');
        const productsData = await productsResponse.json();
        setProducts(productsData);
        
      } catch (err) {
        setError('Failed to fetch data');
        console.error('Error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Filter products based on selected category
  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  // Products sliced for display based on the visibleProductsCount state
  const productsToDisplay = filteredProducts.slice(0, visibleProductsCount);
  
  // Handlers
  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    // Reset display count when category changes
    setVisibleProductsCount(PRODUCTS_PER_LOAD); 
  };

  const handleLoadMore = () => {
    // Increase the count by the load amount, up to the maximum filtered products count
    setVisibleProductsCount(prevCount => prevCount + PRODUCTS_PER_LOAD);
  };
  
  // NEW HANDLER: Resets the visible count to the initial load amount
  const handleShowLess = () => {
    setVisibleProductsCount(PRODUCTS_PER_LOAD);
    // Optional: Scroll to top of the section for better UX
    window.scrollTo({ top: 0, behavior: 'smooth' }); 
  };

  // Format category name for display
  const formatCategoryName = (category) => {
    return category === 'all' ? 'All Products' : category.split('-').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  };

  // --- UI Components (Dark/Vibrant Theme) ---

  // Loading skeleton (Unchanged for brevity)
  if (loading) {
    return (
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-950 min-h-screen">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 animate-pulse">
            <div className="h-10 bg-gray-800 rounded w-80 mx-auto mb-4"></div>
            <div className="h-6 bg-gray-800 rounded w-1/2 mx-auto"></div>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4 mb-10">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-12 bg-gray-800 rounded-full w-28 animate-pulse"></div>
            ))}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {[...Array(PRODUCTS_PER_LOAD)].map((_, i) => (
              <div key={i} className="bg-gray-900 border border-gray-800 rounded-xl p-4 animate-pulse shadow-2xl">
                <div className="h-56 bg-gray-800 rounded mb-6"></div>
                <div className="h-5 bg-gray-700 rounded mb-3"></div>
                <div className="h-4 bg-gray-700 rounded w-3/4 mb-5"></div>
                <div className="h-8 bg-gray-800 rounded w-full mt-4"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Error state (Unchanged for brevity)
  if (error) {
    return (
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-950 min-h-screen">
        <div className="max-w-7xl mx-auto text-center">
          <div className="bg-red-900/40 border border-red-800 rounded-xl p-10 max-w-lg mx-auto shadow-2xl">
            <div className="text-red-400 text-6xl mb-6">❌</div>
            <h3 className="text-2xl font-bold text-red-300 mb-3">Error Loading Products</h3>
            <p className="text-red-400 mb-6">{error}. Check your API connection.</p>
            <button 
              onClick={() => window.location.reload()}
              className="bg-red-600 text-white px-8 py-3 rounded-xl text-lg font-semibold hover:bg-red-700 transition-colors shadow-lg"
            >
              Try Again
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-950 text-gray-300">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header (Unchanged) */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400 mb-4">
            Product Showcase ✨
          </h2>
          <p className="text-gray-400 max-w-3xl mx-auto text-lg">
            Explore our curated selection of high-quality items, ranging from cutting-edge electronics to premium apparel.
          </p>
        </div>

        {/* Category Filter Menu (Unchanged) */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => handleCategoryChange(category)}
              className={`px-6 py-2 rounded-full text-base font-medium transition-all duration-200 shadow-lg ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-cyan-500/30'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-cyan-400 border border-gray-700'
              }`}
            >
              {formatCategoryName(category)}
            </button>
          ))}
        </div>

        {/* Products Count (Unchanged) */}
        <div className="text-center mb-8">
          <p className="text-gray-500 text-md">
            Showing {productsToDisplay.length} of {filteredProducts.length} products
            {selectedCategory !== 'all' && <span className="text-cyan-400"> in {formatCategoryName(selectedCategory)}</span>}
          </p>
        </div>

        {/* Products Grid (Unchanged) */}
        {productsToDisplay.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-purple-400 text-7xl mb-6">🌌</div>
            <h3 className="text-2xl font-bold text-gray-200 mb-3">No Results</h3>
            <p className="text-gray-400">Try selecting a different category or refining your search.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {productsToDisplay.map((product) => (
              <div
                key={product.id}
                className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden shadow-2xl hover:shadow-cyan-900/50 transition-all duration-300 transform hover:-translate-y-1"
              >
                {/* Product Image Container (Unchanged) */}
                <div className="relative aspect-w-1 aspect-h-1 bg-gray-800/50 flex items-center justify-center h-60">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-48 object-contain p-6 group-hover:scale-105 transition-transform duration-300"
                  />
                  
                  {/* Category Badge on Image */}
                  <span className="absolute top-3 left-3 bg-purple-900/70 text-purple-300 text-xs font-semibold px-3 py-1 rounded-full border border-purple-800 backdrop-blur-sm">
                    {formatCategoryName(product.category)}
                  </span>
                </div>

                {/* Product Info (Unchanged) */}
                <div className="p-6 flex flex-col">
                  {/* Title */}
                  <h3 className="font-bold text-white mb-3 line-clamp-2 leading-snug text-lg">
                    {product.title}
                  </h3>

                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex text-cyan-400 text-lg">
                      {'★'.repeat(Math.floor(product.rating?.rate || 0))}
                      {'☆'.repeat(5 - Math.floor(product.rating?.rate || 0))}
                    </div>
                    <span className="text-sm text-gray-500 font-medium">
                      ({(product.rating?.rate || 0).toFixed(1)} / {product.rating?.count || 0} reviews)
                    </span>
                  </div>

                  {/* Price */}
                  <div className="pb-4"> 
                    <span className="text-3xl font-extrabold text-cyan-400">
                      ${(product.price || 0).toFixed(2)}
                    </span>
                  </div>
                  
                  {/* Action - Full-Width Button BELOW Price */}
                  <div className="mt-auto pt-4 border-t border-gray-800"> 
                    <button className="w-full bg-gradient-to-r from-cyan-600 to-purple-600 text-white px-5 py-2.5 rounded-lg text-base font-bold hover:from-cyan-500 hover:to-purple-500 transition-colors duration-200 shadow-lg shadow-cyan-900/50">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* --- Button Group (Show Less / Show More) --- */}
        <div className="text-center mt-12 flex justify-center gap-4">
            
            {/* 1. Show Less Button (Only visible if more than the initial load is shown) */}
            {visibleProductsCount > PRODUCTS_PER_LOAD && (
                <button 
                  onClick={handleShowLess}
                  className="bg-gray-800 text-gray-400 px-8 py-3 rounded-xl text-lg font-semibold hover:bg-gray-700/70 transition-colors duration-200 border border-gray-700 shadow-lg"
                >
                    Show Less Products
                </button>
            )}

            {/* 2. Show More Button (No count displayed) */}
            {filteredProducts.length > productsToDisplay.length && (
                <button 
                  onClick={handleLoadMore}
                  className="bg-gray-800 text-cyan-400 px-10 py-3 rounded-xl text-lg font-semibold hover:bg-gray-700/70 transition-colors duration-200 border border-cyan-500/50 shadow-lg shadow-cyan-900/30"
                >
                    Show More Products
                </button>
            )}
        </div>
      </div>

      <style jsx>{`
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </section>
  );
}