import React from 'react';
import { PRODUCTS, COLORS } from '../constants';
import type { Product } from '../types';

interface ProductDetailViewProps {
  productId: string;
  onBuyNow: (productId: string) => void;
  onBack: () => void;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  productId,
  onBuyNow,
  onBack,
}) => {
  const product = PRODUCTS.find(p => p.id === productId);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">পণ্য পাওয়া যায়নি</h2>
          <button
            onClick={onBack}
            className="px-6 py-2 border border-gold text-gold rounded-lg hover:bg-gold/10"
          >
            ফিরে যান
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray hover:text-gold mb-6 transition-colors"
        >
          <svg className="w-5 h-5 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          ফিরে যান
        </button>

        {/* Product Details */}
        <div className="grid md:grid-cols-2 gap-10">
          {/* Image */}
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden bg-surface border border-border">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {product.stock < 15 && (
              <div className="absolute top-4 left-4 bg-danger text-white text-sm px-3 py-1 rounded-lg">
                সীমিত স্টক: {product.stock} টি
              </div>
            )}
          </div>

          {/* Info */}
          <div>
            <span className="inline-block px-3 py-1 bg-gold/10 text-gold text-sm rounded-full mb-4">
              {product.category}
            </span>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">{product.name}</h1>
            <p className="text-gray text-lg mb-6">{product.description}</p>

            <div className="text-4xl font-bold mb-8" style={{ color: COLORS.gold }}>
              ৳{product.price.toLocaleString()}
            </div>

            {/* Features */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold mb-4">বৈশিষ্ট্যসমূহ:</h3>
              <ul className="space-y-3">
                {product.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Stock Info */}
            <div className="p-4 bg-surface rounded-lg border border-border mb-6">
              <div className="flex items-center justify-between">
                <span className="text-gray">বর্তমান স্টক:</span>
                <span className={`font-semibold ${product.stock < 15 ? 'text-danger' : 'text-success'}`}>
                  {product.stock} টি পণ্য আছে
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => onBuyNow(product.id)}
                className="flex-1 px-8 py-4 rounded-xl font-semibold text-lg transition-all hover:scale-105 text-center"
                style={{ backgroundColor: COLORS.gold, color: COLORS.background }}
              >
                অর্ডার করুন
              </button>
              <button className="px-8 py-4 rounded-xl font-semibold border border-gold text-gold hover:bg-gold/10 transition-all">
                হোয়াটসঅ্যাপ
              </button>
            </div>

            {/* Delivery Info */}
            <div className="mt-6 p-4 bg-surface/50 rounded-lg border border-border">
              <div className="flex items-center gap-3 text-sm text-gray">
                <svg className="w-5 h-5 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                </svg>
                সমগ্র বাংলাদেশে হোম ডেলিভারি | ক্যাশ অন ডেলিভারি
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-8">আরও পণ্য দেখুন</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PRODUCTS.filter(p => p.id !== product.id).map((relatedProduct) => (
              <div
                key={relatedProduct.id}
                onClick={() => onBuyNow(relatedProduct.id)}
                className="group bg-surface rounded-xl overflow-hidden border border-border hover:border-gold transition-all cursor-pointer"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={relatedProduct.image}
                    alt={relatedProduct.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold mb-2 group-hover:text-gold transition-colors">
                    {relatedProduct.name}
                  </h3>
                  <div className="text-lg font-bold" style={{ color: COLORS.gold }}>
                    ৳{relatedProduct.price.toLocaleString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
