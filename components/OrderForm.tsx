
import React, { useState, useEffect } from 'react';
import { BREAK_PRICE, WHATSAPP_NUMBER } from '../constants';

const OrderForm: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [quantity, setQuantity] = useState<number | string>('');
  const [totalPrice, setTotalPrice] = useState(0);
  const [error, setError] = useState('');

  useEffect(() => {
    const numQuantity = Number(quantity);
    if (!isNaN(numQuantity) && numQuantity >= 0) {
      setTotalPrice(numQuantity * BREAK_PRICE);
    } else {
      setTotalPrice(0);
    }
  }, [quantity]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!phone.trim()) {
      setError('Please enter your phone number.');
      return;
    }
    const numQuantity = Number(quantity);
    if (isNaN(numQuantity) || numQuantity <= 0) {
      setError('Please enter a valid quantity of breaks.');
      return;
    }

    const message = `New Break Order\nName: ${name}\nPhone: ${phone}\nBreaks: ${numQuantity.toLocaleString()}\nTotal Price: PKR ${totalPrice.toLocaleString()}`;
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="order" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Place Your Order</h2>
        <div className="max-w-lg mx-auto bg-gray-50 p-8 rounded-xl shadow-lg">
          <form onSubmit={handleSubmit} noValidate>
            <div className="mb-4">
              <label htmlFor="name" className="block text-gray-700 font-medium mb-2">Name</label>
              <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary" required />
            </div>
            <div className="mb-4">
              <label htmlFor="phone" className="block text-gray-700 font-medium mb-2">Phone Number</label>
              <input type="tel" id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary" required />
            </div>
            <div className="mb-6">
              <label htmlFor="quantity" className="block text-gray-700 font-medium mb-2">Number of Breaks</label>
              <input type="number" id="quantity" value={quantity} onChange={(e) => setQuantity(e.target.value)} min="1" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary" required />
            </div>
            
            <div className="text-center bg-blue-100 text-primary p-4 rounded-lg mb-6">
              <p className="text-xl font-bold">Total Price: PKR {totalPrice.toLocaleString()}</p>
            </div>

            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
                <span className="block sm:inline">{error}</span>
              </div>
            )}

            <button type="submit" className="w-full bg-primary text-white font-bold py-3 px-4 rounded-lg hover:bg-primary-dark transition duration-300 transform hover:scale-105">
              Order via WhatsApp
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default OrderForm;
