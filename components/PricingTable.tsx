
import React from 'react';
import { BREAK_PRICE } from '../constants';

const pricingTiers = [
  { quantity: 1, popular: false },
  { quantity: 1000, popular: true },
  { quantity: 3000, popular: false },
  { quantity: 10000, popular: false },
];

const PricingTable: React.FC = () => {
  return (
    <section id="pricing" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Our Pricing</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {pricingTiers.map((tier) => (
            <div key={tier.quantity} className={`relative border rounded-lg p-6 text-center flex flex-col transition duration-300 ${tier.popular ? 'bg-primary text-white border-primary shadow-2xl scale-105' : 'bg-white border-gray-200 hover:shadow-xl'}`}>
              {tier.popular && (
                <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2 bg-yellow-400 text-gray-800 text-xs font-bold px-3 py-1 rounded-full uppercase">Most Popular</div>
              )}
              <h3 className={`text-xl font-semibold mb-2 ${tier.popular ? 'text-white' : 'text-gray-800'}`}>
                {tier.quantity.toLocaleString()} {tier.quantity > 1 ? 'Breaks' : 'Break'}
              </h3>
              <div className="my-4">
                <span className={`text-4xl font-extrabold ${tier.popular ? 'text-white' : 'text-primary'}`}>
                  PKR {(tier.quantity * BREAK_PRICE).toLocaleString()}
                </span>
              </div>
              <p className={`mt-auto text-sm ${tier.popular ? 'text-blue-100' : 'text-gray-500'}`}>Simple and transparent pricing.</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingTable;
