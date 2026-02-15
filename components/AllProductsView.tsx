import React, { useState } from 'react';
import { PRODUCTS, COLORS } from '../constants';

interface AllProductsViewProps {
  onBuyNow: (productId: string) => void;
  onViewDetail: (productId: string) => void;
}

export const AllProductsView: React.FC<AllProductsViewProps> = ({ onBuyNow, onViewDetail }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Flagship', 'Home Scent', 'Portable'];

  const filteredProducts = selectedCategory === 'All'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">আমাদের পণ্যসমূহ</h1>
          <p className="text-gray">প্রিমিয়াম কোয়ালিটি, সেরা দাম</p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                selectedCategory === category
                  ? 'bg-gold text-background'
                  : 'bg-surface text-gray hover:text-white'
              }`}
              style={selectedCategory === category ? { backgroundColor: COLORS.gold, color: COLORS.background } : {}}
            >
              {category === 'All' ? 'সব' : category}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="group bg-surface rounded-xl overflow-hidden border border-border hover:border-gold transition-all duration-300 cursor-pointer"
                onClick={() => onViewDetail(product.id)}
              >
                <div className="relative overflow-hidden aspect-square">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  {product.stock < 15 && (
                    <div className="absolute top-3 right-3 bg-danger text-white text-xs px-2 py-1 rounded">
                      সীমিত স্টক ({product.stock})
                    </div>
                  )}
                  {product.category === 'Flagship' && (
                    <div className="absolute top-3 left-3 bg-gold text-background text-xs px-2 py-1 rounded font-semibold">
                      ফ্ল্যাগশিপ
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-gold transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-gray text-sm mb-4 line-clamp-2">{product.description}</p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {product.features.slice(0, 2).map((feature, idx) => (
                      <span key={idx} className="text-xs bg-border text-gray px-2 py-1 rounded">
                        {feature}
                      </span>
                    ))}
                    {product.features.length > 2 && (
                      <span className="text-xs text-gray">+{product.features.length - 2}</span>
                    )}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="text-xl font-bold" style={{ color: COLORS.gold }}>
                      ৳{product.price.toLocaleString()}
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onBuyNow(product.id);
                      }}
                      className="px-4 py-2 rounded-lg text-sm font-semibold transition-all hover:scale-105"
                      style={{ backgroundColor: COLORS.gold, color: COLORS.background }}
                    >
                      কিনুন
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-gray">
            কোন পণ্য পাওয়া যায়নি
          </div>
        )}
      </div>
    </div>
  );
};
