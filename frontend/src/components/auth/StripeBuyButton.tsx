"use client";

import { useEffect } from 'react';
import React from 'react';

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'stripe-buy-button': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        'buy-button-id': string;
        'publishable-key': string;
        'customer-email': string;
        'client-reference-id': string; // Removed the trailing space here
      }
    }
  }
}
interface StripeBuyButtonProps {
  buttonId?: string;
  publishableKey?: string;
  email:string;
  clientReferenceId: string;
}




const StripeBuyButton: React.FC<StripeBuyButtonProps> = ({ buttonId, publishableKey, email, clientReferenceId }) => {
  useEffect(() => {
    if (!buttonId || !publishableKey) return;
    const script = document.createElement('script');
    script.src = 'https://js.stripe.com/v3/buy-button.js';
    script.async = true;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, [buttonId, publishableKey]);

  if (!buttonId || !publishableKey) {
    return <p>Checkout is unavailable in this preview.</p>;
  }


  return (

    <stripe-buy-button
      buy-button-id={buttonId}
      publishable-key={publishableKey}
      customer-email={email}
      client-reference-id={clientReferenceId}
    ></stripe-buy-button>
  );
};

export default StripeBuyButton;
