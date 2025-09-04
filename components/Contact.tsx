
import React from 'react';
import { WHATSAPP_NUMBER, EMAIL_ADDRESS } from '../constants';
import WhatsappIcon from './icons/WhatsappIcon';
import EmailIcon from './icons/EmailIcon';

const Contact: React.FC = () => {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}`;
  const emailUrl = `mailto:${EMAIL_ADDRESS}`;

  return (
    <section id="contact" className="py-20 bg-gray-800 text-white">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>
        <p className="text-gray-300 max-w-2xl mx-auto mb-10">
          Have questions? Need a custom quote? Contact us directly. We're here to help!
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 bg-green-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-green-600 transition duration-300 transform hover:scale-105 w-full sm:w-auto"
          >
            <WhatsappIcon className="w-6 h-6" />
            <span>Chat on WhatsApp</span>
          </a>
          <a
            href={emailUrl}
            className="flex items-center justify-center gap-3 bg-blue-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-600 transition duration-300 transform hover:scale-105 w-full sm:w-auto"
          >
            <EmailIcon className="w-6 h-6" />
            <span>Send us an Email</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
