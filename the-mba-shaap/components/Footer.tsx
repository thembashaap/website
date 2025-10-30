
import React from 'react';
import { Icon } from './Icon';

export const Footer: React.FC = () => {
    return (
        <footer className="bg-white text-dark-text py-12">
            <div className="container mx-auto text-center px-4">
                <h3 className="font-serif text-3xl font-bold text-brand-green-dark mb-4">The MBA Shaap</h3>
                <p className="text-gray-600 mb-6">Authentic Kerala products, reimagined.</p>
                <div className="flex justify-center space-x-6 mb-8">
                    <a href="https://www.instagram.com/the.mba.shaap?igsh=MWY3YmY4bGY3OWNuMQ==" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-gray-500 hover:text-brand-green transition-colors">
                        <Icon name="instagram" className="w-6 h-6" />
                    </a>
                    <a href="https://wa.me/918943031814" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="text-gray-500 hover:text-brand-green transition-colors">
                        <Icon name="whatsapp" className="w-6 h-6" />
                    </a>
                    <a href="mailto:thembashaap@gmail.com" aria-label="Email" className="text-gray-500 hover:text-brand-green transition-colors">
                        <Icon name="mail" className="w-6 h-6" />
                    </a>
                </div>
                <p className="text-sm text-gray-400">&copy; {new Date().getFullYear()} The MBA Shaap. All Rights Reserved.</p>
            </div>
        </footer>
    );
};
