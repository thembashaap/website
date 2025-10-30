
import React from 'react';
import { Product } from '../types';
import { GradientSlideButton } from './GradientSlideButton';

interface ProductCardProps {
  product: Product;
  onCardClick: () => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onCardClick }) => {
  const renderProductName = () => {
    if (product.name === 'Kerala Authentic Spice Mix Kombucha') {
      return <>Kerala Authentic<br />Spice Mix Kombucha</>;
    } else if (product.name.endsWith('Kombucha')) {
      const lastSpaceIndex = product.name.lastIndexOf(' ');
      if (lastSpaceIndex !== -1) {
          return <>{product.name.substring(0, lastSpaceIndex)}<br />{product.name.substring(lastSpaceIndex + 1)}</>;
      }
    }
    return product.name;
  };

  return (
    <div 
      className="w-64 flex-shrink-0 snap-center text-center group bg-white p-4 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 h-full flex flex-col justify-between"
    >
      <div>
        <div className="relative mb-4">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-105 rounded-xl" 
            style={{aspectRatio: '1 / 1'}}
          />
        </div>
        <h4 className="font-bold text-lg text-brand-green mt-2 h-14 flex items-center justify-center">
          {renderProductName()}
        </h4>
      </div>
      <div className="mt-4">
        <GradientSlideButton onClick={onCardClick} className="w-full text-sm py-2 px-4">
            View Details
        </GradientSlideButton>
      </div>
    </div>
  );
};