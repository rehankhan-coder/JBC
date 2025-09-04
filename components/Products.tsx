
import React from 'react';

const ProductCard: React.FC<{ imageUrl: string; title: string; description: string }> = ({ imageUrl, title, description }) => (
  <div className="bg-white rounded-lg shadow-lg overflow-hidden transform transition duration-500 hover:scale-105">
    <img src={imageUrl} alt={title} className="w-full h-56 object-cover" />
    <div className="p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  </div>
);

const Products: React.FC = () => {
  const products = [
    {
      imageUrl: "https://picsum.photos/400/300?random=1",
      title: "Standard Breaks",
      description: "High-quality breaks designed for durability and performance.",
    },
    {
      imageUrl: "https://picsum.photos/400/300?random=2",
      title: "Heavy-Duty Breaks",
      description: "Built to withstand tougher conditions, ensuring maximum reliability.",
    },
    {
      imageUrl: "https://picsum.photos/400/300?random=3",
      title: "Economy Breaks",
      description: "Affordable and dependable, perfect for large-scale projects.",
    },
  ];

  return (
    <section id="products" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">Our Breaks</h2>
        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
          We pride ourselves on providing breaks that are not only affordable but also meet the highest standards of quality and durability. Simple pricing, exceptional value.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <ProductCard key={index} {...product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
