import React from 'react';

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: 'pickles' | 'fermented-drinks';
  image: string;
  expandedContent: { label: string; value: string }[];
}
