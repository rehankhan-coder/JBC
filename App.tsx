
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Products from './components/Products';
import Calculator from './components/Calculator';
import PricingTable from './components/PricingTable';
import OrderForm from './components/OrderForm';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      <Header />
      <main>
        <Hero />
        <Products />
        <Calculator />
        <PricingTable />
        <OrderForm />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
