import React from 'react';

interface IconProps {
  name: 'instagram' | 'whatsapp' | 'mail' | 'search' | 'buy' | 'close';
  className?: string;
}

export const Icon: React.FC<IconProps> = ({ name, className }) => {
  const iconMap: Record<string, React.ReactElement> = {
    'instagram': (
      <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M9 22H15C20 22 22 20 22 15V9C22 4 20 2 15 2H9C4 2 2 4 2 9V15C2 20 4 22 9 22Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 15.5C13.933 15.5 15.5 13.933 15.5 12C15.5 10.067 13.933 8.5 12 8.5C10.067 8.5 8.5 10.067 8.5 12C8.5 13.933 10.067 15.5 12 15.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M17.636 7.02501L17.625 7.02501" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    'whatsapp': (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.894 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.886-.001 2.267.655 4.398 1.908 6.166l-1.138 4.167 4.274-1.119z" />
            <path d="M15.245 14.122c-.227-.114-1.338-.662-1.545-.736-.208-.075-.357-.114-.507.114-.149.227-.584.736-.716.886-.133.149-.266.169-.493.056-.227-.114-.944-.349-1.8-1.111-.668-.578-1.111-1.291-1.244-1.518-.133-.227-.014-.349.1-.463.102-.102.227-.266.34-.399.114-.133.149-.227.224-.378.075-.149.038-.284-.019-.398-.056-.114-.507-1.222-.693-1.672-.186-.45-.372-.39-.507-.396-.122-.005-.266-.005-.41-.005-.144 0-.372.056-.569.284-.196.227-.753.736-.753 1.792 0 1.056.77 2.066.886 2.216.114.149 1.545 2.36 3.754 3.325.525.237.937.378 1.264.476.545.16 1.044.133 1.443.075.447-.056 1.338-.545 1.524-1.071.186-.525.186-.973.132-1.071-.054-.099-.196-.149-.41-.26z" />
        </svg>
    ),
    'mail': (
       <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
         <path d="M17 20.5H7C4 20.5 2 19 2 15.5V8.5C2 5 4 3.5 7 3.5H17C20 3.5 22 5 22 8.5V15.5C22 19 20 20.5 17 20.5Z" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
         <path d="M17 9L13.87 11.5C12.84 12.32 11.15 12.32 10.12 11.5L7 9" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
       </svg>
    ),
    'search': (
       <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M11.5 21C16.7467 21 21 16.7467 21 11.5C21 6.25329 16.7467 2 11.5 2C6.25329 2 2 6.25329 2 11.5C2 16.7467 6.25329 21 11.5 21Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M22 22L20 20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
       </svg>
    ),
    'buy': (
       <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M2 3H5.24138C6.01259 3 6.67134 3.53488 6.83221 4.29302L8.60115 12.707C8.76201 13.4651 9.42076 14 10.192 14H18.5C19.2558 14 19.9046 13.4884 20.0456 12.7558L21.0456 7.75581C21.2361 6.75581 20.4804 6 19.5 6H7" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M10 14L8.60115 12.707" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="10.5" cy="18.5" r="1.5" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="17.5" cy="18.5" r="1.5" stroke="currentColor" strokeWidth="1.5"/>
       </svg>
    ),
    'close': (
       <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
       </svg>
    ),
  };

  return iconMap[name] || null;
};