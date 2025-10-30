import React, { useEffect } from 'react';
import { Product } from '../types';
import { Icon } from './Icon';

interface ProductModalProps {
  product: Product;
  onClose: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'auto';
    };
  }, [onClose]);

  const whatsappNumber = '+918943031814';
  const message = encodeURIComponent(`Hi, I'm interested in the ${product.name}. I'd like to make an enquiry.`);
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

  return (
    <div 
      className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-title"
    >
      <div 
        className="relative bg-light-bg rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-8 animate-slideInUp"
        onClick={(e) => e.stopPropagation()}
      >
        <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-800 transition-colors z-10"
            aria-label="Close product details"
        >
            <Icon name="close" className="w-8 h-8"/>
        </button>

        {/* Left Column: Image */}
        <div className="flex items-center justify-center">
             <img src={product.image} alt={product.name} className="w-full max-w-sm object-contain rounded-2xl"/>
        </div>

        {/* Right Column: Details */}
        <div className="flex flex-col justify-center">
            <h2 id="product-title" className="font-serif text-3xl md:text-4xl text-brand-green-dark font-bold">{product.name}</h2>
            <p className="text-2xl font-bold text-dark-text my-2">₹{product.price}</p>
            <p className="text-gray-600 mb-6">{product.description}</p>
            
            <div className="border-t border-gray-200 pt-4 space-y-2">
                {product.expandedContent.map((detail, index) => (
                    <div key={index} className="flex justify-between text-sm">
                        <span className="font-semibold text-gray-700">{detail.label}</span>
                        <span className="text-gray-500">{detail.value}</span>
                    </div>
                ))}
            </div>

            <a 
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 w-full flex items-center justify-center space-x-3 bg-brand-green text-white px-6 py-3 rounded-full hover:bg-brand-green-dark transition-colors font-bold text-lg"
              >
                <Icon name="buy" className="w-6 h-6"/>
                <span>Buy Now</span>
            </a>
        </div>
      </div>
       <style>{`
        .animate-slideInUp {
            animation: slideInUp 0.3s ease-out forwards;
        }
        @keyframes slideInUp {
            from { transform: translateY(20px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
};
